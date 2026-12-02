from datetime import datetime, timedelta
from django.db.models import Count, Avg, Sum, Q
from django.utils import timezone
from .models import Employee, Attendance, Task, Project, LeaveRequest, SecurityLog

# ==================== ANALYTICS HELPERS ====================

def get_employee_statistics():
    """
    Calculate overall employee statistics
    Returns: dict with employee counts by role, department, etc.
    """
    total_employees = Employee.objects.filter(is_active=True).count()
    
    stats = {
        'total_employees': total_employees,
        'management_count': Employee.objects.filter(role='management', is_active=True).count(),
        'admin_count': Employee.objects.filter(role='admin', is_active=True).count(),
        'user_count': Employee.objects.filter(role='user', is_active=True).count(),
        'by_department': list(Employee.objects.filter(is_active=True)
                              .values('department')
                              .annotate(count=Count('id'))
                              .order_by('-count')),
        'by_employment_type': list(Employee.objects.filter(is_active=True)
                                   .values('employment_type')
                                   .annotate(count=Count('id'))),
    }
    return stats


def get_attendance_statistics(start_date=None, end_date=None):
    """
    Calculate attendance statistics for a date range
    Returns: dict with attendance metrics
    """
    if not start_date:
        start_date = timezone.now().date() - timedelta(days=30)
    if not end_date:
        end_date = timezone.now().date()
    
    attendance_records = Attendance.objects.filter(date__range=[start_date, end_date])
    
    total_records = attendance_records.count()
    present_count = attendance_records.filter(status='present').count()
    absent_count = attendance_records.filter(status='absent').count()
    
    attendance_percentage = (present_count / total_records * 100) if total_records > 0 else 0
    
    stats = {
        'total_records': total_records,
        'present_count': present_count,
        'absent_count': absent_count,
        'half_day_count': attendance_records.filter(status='half_day').count(),
        'on_leave_count': attendance_records.filter(status='on_leave').count(),
        'wfh_count': attendance_records.filter(status='work_from_home').count(),
        'attendance_percentage': round(attendance_percentage, 2),
        'average_working_hours': attendance_records.aggregate(Avg('working_hours'))['working_hours__avg'] or 0,
    }
    return stats


def get_project_statistics():
    """
    Calculate project statistics
    Returns: dict with project metrics
    """
    total_projects = Project.objects.count()
    
    stats = {
        'total_projects': total_projects,
        'active_projects': Project.objects.filter(status='in_progress').count(),
        'completed_projects': Project.objects.filter(status='completed').count(),
        'on_hold_projects': Project.objects.filter(status='on_hold').count(),
        'planning_projects': Project.objects.filter(status='planning').count(),
        'average_completion': Project.objects.aggregate(Avg('completion_percentage'))['completion_percentage__avg'] or 0,
        'by_priority': list(Project.objects.values('priority')
                           .annotate(count=Count('id'))
                           .order_by('-count')),
    }
    return stats


def get_task_statistics(employee_id=None):
    """
    Calculate task statistics, optionally filtered by employee
    Returns: dict with task metrics
    """
    tasks = Task.objects.all()
    
    if employee_id:
        tasks = tasks.filter(assigned_to_id=employee_id)
    
    total_tasks = tasks.count()
    
    stats = {
        'total_tasks': total_tasks,
        'pending_tasks': tasks.filter(status='pending').count(),
        'in_progress_tasks': tasks.filter(status='in_progress').count(),
        'completed_tasks': tasks.filter(status='completed').count(),
        'review_tasks': tasks.filter(status='review').count(),
        'overdue_tasks': tasks.filter(due_date__lt=timezone.now().date(), status__in=['pending', 'in_progress']).count(),
        'by_priority': list(tasks.values('priority')
                           .annotate(count=Count('id'))
                           .order_by('-count')),
        'average_progress': tasks.aggregate(Avg('progress_percentage'))['progress_percentage__avg'] or 0,
    }
    return stats


def get_leave_statistics(start_date=None, end_date=None):
    """
    Calculate leave request statistics
    Returns: dict with leave metrics
    """
    if not start_date:
        start_date = timezone.now().date() - timedelta(days=90)
    if not end_date:
        end_date = timezone.now().date()
    
    leave_requests = LeaveRequest.objects.filter(start_date__range=[start_date, end_date])
    
    stats = {
        'total_requests': leave_requests.count(),
        'pending_requests': leave_requests.filter(status='pending').count(),
        'approved_requests': leave_requests.filter(status='approved').count(),
        'rejected_requests': leave_requests.filter(status='rejected').count(),
        'by_leave_type': list(leave_requests.values('leave_type')
                             .annotate(count=Count('id'))
                             .order_by('-count')),
        'total_leave_days': leave_requests.filter(status='approved').aggregate(Sum('total_days'))['total_days__sum'] or 0,
    }
    return stats


# ==================== PRODUCTIVITY HELPERS ====================

def calculate_employee_productivity(employee_id, start_date=None, end_date=None):
    """
    Calculate productivity metrics for an employee
    Returns: dict with productivity scores
    """
    if not start_date:
        start_date = timezone.now().date() - timedelta(days=30)
    if not end_date:
        end_date = timezone.now().date()
    
    # Task completion rate
    tasks = Task.objects.filter(assigned_to_id=employee_id, created_at__date__range=[start_date, end_date])
    total_tasks = tasks.count()
    completed_tasks = tasks.filter(status='completed').count()
    task_completion_rate = (completed_tasks / total_tasks * 100) if total_tasks > 0 else 0
    
    # Attendance rate
    attendance = Attendance.objects.filter(employee_id=employee_id, date__range=[start_date, end_date])
    total_days = attendance.count()
    present_days = attendance.filter(status__in=['present', 'work_from_home']).count()
    attendance_rate = (present_days / total_days * 100) if total_days > 0 else 0
    
    # Average working hours
    avg_hours = attendance.aggregate(Avg('working_hours'))['working_hours__avg'] or 0
    
    # On-time task completion
    on_time_tasks = tasks.filter(status='completed', completed_date__lte=timezone.now().date()).count()
    on_time_rate = (on_time_tasks / completed_tasks * 100) if completed_tasks > 0 else 0
    
    productivity_score = (task_completion_rate * 0.4 + attendance_rate * 0.3 + on_time_rate * 0.3)
    
    return {
        'employee_id': employee_id,
        'period': f"{start_date} to {end_date}",
        'total_tasks': total_tasks,
        'completed_tasks': completed_tasks,
        'task_completion_rate': round(task_completion_rate, 2),
        'attendance_rate': round(attendance_rate, 2),
        'average_working_hours': round(avg_hours, 2),
        'on_time_completion_rate': round(on_time_rate, 2),
        'productivity_score': round(productivity_score, 2),
    }


def calculate_team_productivity(team_id, start_date=None, end_date=None):
    """
    Calculate productivity metrics for a team
    Returns: dict with team productivity scores
    """
    from .models import TeamMember
    
    if not start_date:
        start_date = timezone.now().date() - timedelta(days=30)
    if not end_date:
        end_date = timezone.now().date()
    
    team_members = TeamMember.objects.filter(team_id=team_id, is_active=True)
    member_ids = team_members.values_list('employee_id', flat=True)
    
    # Aggregate team tasks
    tasks = Task.objects.filter(assigned_to_id__in=member_ids, created_at__date__range=[start_date, end_date])
    total_tasks = tasks.count()
    completed_tasks = tasks.filter(status='completed').count()
    
    # Aggregate team attendance
    attendance = Attendance.objects.filter(employee_id__in=member_ids, date__range=[start_date, end_date])
    total_attendance = attendance.count()
    present_count = attendance.filter(status__in=['present', 'work_from_home']).count()
    
    task_completion_rate = (completed_tasks / total_tasks * 100) if total_tasks > 0 else 0
    attendance_rate = (present_count / total_attendance * 100) if total_attendance > 0 else 0
    
    return {
        'team_id': team_id,
        'period': f"{start_date} to {end_date}",
        'team_size': team_members.count(),
        'total_tasks': total_tasks,
        'completed_tasks': completed_tasks,
        'task_completion_rate': round(task_completion_rate, 2),
        'attendance_rate': round(attendance_rate, 2),
        'average_productivity': round((task_completion_rate + attendance_rate) / 2, 2),
    }


# ==================== DASHBOARD DATA HELPERS ====================

def get_admin_dashboard_data():
    """
    Aggregate data for admin dashboard
    Returns: dict with all admin dashboard metrics
    """
    today = timezone.now().date()
    
    return {
        'total_employees': Employee.objects.filter(is_active=True).count(),
        'total_projects': Project.objects.count(),
        'active_projects': Project.objects.filter(status='in_progress').count(),
        'active_tasks': Task.objects.filter(status__in=['pending', 'in_progress']).count(),
        'attendance_today': Attendance.objects.filter(date=today, status='present').count(),
        'attendance_percentage': get_attendance_statistics(today, today)['attendance_percentage'],
        'pending_leave_requests': LeaveRequest.objects.filter(status='pending').count(),
        'task_statistics': get_task_statistics(),
        'project_statistics': get_project_statistics(),
    }


def get_management_dashboard_data():
    """
    Aggregate data for management dashboard
    Returns: dict with all management dashboard metrics
    """
    today = timezone.now().date()
    last_30_days = today - timedelta(days=30)
    
    return {
        'company_overview': get_employee_statistics(),
        'project_overview': get_project_statistics(),
        'attendance_overview': get_attendance_statistics(last_30_days, today),
        'task_overview': get_task_statistics(),
        'leave_overview': get_leave_statistics(last_30_days, today),
        'security_alerts': SecurityLog.objects.filter(is_suspicious=True, created_at__date__gte=last_30_days).count(),
        'recent_activities': SecurityLog.objects.filter(created_at__date__gte=last_30_days).count(),
    }


def get_user_dashboard_data(employee_id):
    """
    Aggregate data for user dashboard
    Returns: dict with user-specific dashboard metrics
    """
    today = timezone.now().date()
    
    return {
        'assigned_tasks': Task.objects.filter(assigned_to_id=employee_id, status__in=['pending', 'in_progress']).count(),
        'completed_tasks': Task.objects.filter(assigned_to_id=employee_id, status='completed').count(),
        'pending_tasks': Task.objects.filter(assigned_to_id=employee_id, status='pending').count(),
        'attendance_this_month': Attendance.objects.filter(
            employee_id=employee_id,
            date__month=today.month,
            date__year=today.year
        ).count(),
        'productivity_metrics': calculate_employee_productivity(employee_id),
        'task_statistics': get_task_statistics(employee_id),
    }


# ==================== VALIDATION HELPERS ====================

def validate_date_range(start_date, end_date):
    """
    Validate that start_date is before end_date
    Returns: tuple (is_valid, error_message)
    """
    if start_date and end_date:
        if start_date > end_date:
            return False, "Start date must be before end date"
    return True, None


def validate_employee_email(email):
    """
    Validate employee email domain
    Returns: tuple (is_valid, role, error_message)
    """
    if not email:
        return False, None, "Email is required"
    
    if email.endswith('@management.com'):
        return True, 'management', None
    elif email.endswith('@admin.com'):
        return True, 'admin', None
    elif email.endswith('@user.com'):
        return True, 'user', None
    else:
        return False, None, "Invalid email domain. Must end with @management.com, @admin.com, or @user.com"


def generate_employee_id(department=None):
    """
    Generate unique employee ID
    Format: DEPT-YYYY-XXXX (e.g., IT-2026-0001)
    """
    year = timezone.now().year
    dept_code = department[:3].upper() if department else 'EMP'
    
    # Get last employee ID for this department and year
    last_employee = Employee.objects.filter(
        employee_id__startswith=f"{dept_code}-{year}"
    ).order_by('-employee_id').first()
    
    if last_employee and last_employee.employee_id:
        last_number = int(last_employee.employee_id.split('-')[-1])
        new_number = last_number + 1
    else:
        new_number = 1
    
    return f"{dept_code}-{year}-{new_number:04d}"


def generate_project_code(project_name):
    """
    Generate unique project code from project name
    Format: PROJ-XXXX (e.g., PROJ-0001)
    """
    # Get last project code
    last_project = Project.objects.order_by('-project_code').first()
    
    if last_project and last_project.project_code:
        try:
            last_number = int(last_project.project_code.split('-')[-1])
            new_number = last_number + 1
        except:
            new_number = 1
    else:
        new_number = 1
    
    return f"PROJ-{new_number:04d}"


def generate_job_code(department):
    """
    Generate unique job code
    Format: JOB-DEPT-XXXX (e.g., JOB-IT-0001)
    """
    dept_code = department[:3].upper() if department else 'GEN'
    
    last_job = JobOpening.objects.filter(
        job_code__startswith=f"JOB-{dept_code}"
    ).order_by('-job_code').first()
    
    if last_job and last_job.job_code:
        last_number = int(last_job.job_code.split('-')[-1])
        new_number = last_number + 1
    else:
        new_number = 1
    
    return f"JOB-{dept_code}-{new_number:04d}"


# ==================== SECURITY HELPERS ====================

def log_security_event(employee, action_type, description, request=None, is_suspicious=False):
    """
    Create a security log entry
    """
    ip_address = None
    user_agent = None
    
    if request:
        ip_address = request.META.get('REMOTE_ADDR')
        user_agent = request.META.get('HTTP_USER_AGENT')
    
    SecurityLog.objects.create(
        employee=employee,
        action_type=action_type,
        description=description,
        ip_address=ip_address,
        user_agent=user_agent,
        is_suspicious=is_suspicious,
        severity='high' if is_suspicious else 'low'
    )


def check_suspicious_activity(employee, action_type):
    """
    Check for suspicious activity patterns
    Returns: bool indicating if activity is suspicious
    """
    # Check for multiple failed login attempts
    if action_type == 'failed_login':
        recent_failures = SecurityLog.objects.filter(
            employee=employee,
            action_type='failed_login',
            created_at__gte=timezone.now() - timedelta(minutes=15)
        ).count()
        
        if recent_failures >= 3:
            return True
    
    # Check for unusual access patterns
    if action_type == 'data_access':
        recent_access = SecurityLog.objects.filter(
            employee=employee,
            action_type='data_access',
            created_at__gte=timezone.now() - timedelta(minutes=5)
        ).count()
        
        if recent_access >= 10:
            return True
    
    return False
