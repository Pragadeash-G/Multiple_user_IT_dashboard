from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView, RetrieveAPIView, CreateAPIView, UpdateAPIView, DestroyAPIView
from django.db.models import Q, Count, Avg
from django.utils import timezone
from datetime import timedelta, datetime

from .models import (
    Employee, Team, TeamMember, Project, Task, Attendance,
    LeaveRequest, Report, Notification, SecurityLog, JobOpening, JobApplication
)
from .serializers import *
from .utils import *

# ==================== EXISTING LOGIN SYSTEM (DO NOT MODIFY) ====================

@api_view(['POST'])
def register(request):
    """
    EXISTING REGISTRATION ENDPOINT - DO NOT MODIFY
    Handles user registration with role-based email detection
    """
    name = request.data.get("name")
    email = request.data.get("email")
    password = request.data.get("password")

    # ================= ROLE DETECTION =================
    if email.endswith("@management.com"):
        role = "management"
    elif email.endswith("@admin.com"):
        role = "admin"
    elif email.endswith("@user.com"):
        role = "user"
    else:
        return Response({
            "success": False,
            "message": "Invalid Email Domain"
        })

    # ================= SAVE USER =================
    Employee.objects.create(
        name=name,
        email=email,
        password=password,
        role=role
    )

    return Response({
        "success": True,
        "message": "User Registered Successfully"
    })

@api_view(['POST'])
def login(request):
    """
    EXISTING LOGIN ENDPOINT - DO NOT MODIFY
    Handles user authentication and returns role-based routing
    """
    email = request.data.get("email")
    password = request.data.get("password")

    try:
        user = Employee.objects.get(
            email=email,
            password=password
        )

        return Response({
            "success": True,
            "role": user.role,
            "name": user.name
        })

    except:
        return Response({
            "success": False,
            "message": "Invalid Credentials"
        })


# ==================== EMPLOYEE MANAGEMENT MODULE ====================

@api_view(['GET'])
def employee_list(request):
    """
    Get all employees with optional filtering
    Query params: department, role, search
    """
    employees = Employee.objects.filter(is_active=True)
    
    # Apply filters
    department = request.GET.get('department')
    role = request.GET.get('role')
    search = request.GET.get('search')
    
    if department:
        employees = employees.filter(department=department)
    if role:
        employees = employees.filter(role=role)
    if search:
        employees = employees.filter(
            Q(name__icontains=search) | 
            Q(email__icontains=search) | 
            Q(employee_id__icontains=search)
        )
    
    serializer = EmployeeListSerializer(employees, many=True)
    return Response({
        "success": True,
        "count": employees.count(),
        "employees": serializer.data
    })

@api_view(['GET'])
def employee_detail(request, employee_id):
    """
    Get detailed information about a specific employee
    """
    try:
        employee = Employee.objects.get(id=employee_id, is_active=True)
        serializer = EmployeeSerializer(employee)
        return Response({
            "success": True,
            "employee": serializer.data
        })
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def employee_create(request):
    """
    Create a new employee
    Requires: name, email, password, and other employee details
    """
    serializer = EmployeeCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        # Auto-generate employee_id if not provided
        if not serializer.validated_data.get('employee_id'):
            department = serializer.validated_data.get('department', 'EMP')
            serializer.validated_data['employee_id'] = generate_employee_id(department)
        
        employee = serializer.save()
        
        return Response({
            "success": True,
            "message": "Employee created successfully",
            "employee": EmployeeSerializer(employee).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT', 'PATCH'])
def employee_update(request, employee_id):
    """
    Update employee information
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        serializer = EmployeeUpdateSerializer(employee, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "message": "Employee updated successfully",
                "employee": EmployeeSerializer(employee).data
            })
        
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['DELETE'])
def employee_delete(request, employee_id):
    """
    Soft delete employee (set is_active=False)
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        employee.is_active = False
        employee.save()
        
        return Response({
            "success": True,
            "message": "Employee deleted successfully"
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def employee_promote(request, employee_id):
    """
    Promote employee (change role or designation)
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        new_role = request.data.get('role')
        new_designation = request.data.get('designation')
        
        if new_role:
            employee.role = new_role
        if new_designation:
            employee.designation = new_designation
        
        employee.save()
        
        return Response({
            "success": True,
            "message": "Employee promoted successfully",
            "employee": EmployeeSerializer(employee).data
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def employee_search(request):
    """
    Advanced employee search
    Query params: q (search query)
    """
    query = request.GET.get('q', '')
    
    if not query:
        return Response({
            "success": False,
            "message": "Search query required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    employees = Employee.objects.filter(
        Q(name__icontains=query) |
        Q(email__icontains=query) |
        Q(employee_id__icontains=query) |
        Q(department__icontains=query) |
        Q(designation__icontains=query),
        is_active=True
    )
    
    serializer = EmployeeListSerializer(employees, many=True)
    return Response({
        "success": True,
        "count": employees.count(),
        "employees": serializer.data
    })

@api_view(['GET'])
def employee_statistics(request):
    """
    Get employee statistics and analytics
    """
    stats = get_employee_statistics()
    return Response({
        "success": True,
        "statistics": stats
    })


# ==================== TEAM MANAGEMENT MODULE ====================

@api_view(['GET'])
def team_list(request):
    """
    Get all teams with member details
    """
    teams = Team.objects.filter(is_active=True)
    serializer = TeamSerializer(teams, many=True)
    return Response({
        "success": True,
        "count": teams.count(),
        "teams": serializer.data
    })

@api_view(['POST'])
def team_create(request):
    """
    Create a new team
    """
    serializer = TeamCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        team = serializer.save()
        return Response({
            "success": True,
            "message": "Team created successfully",
            "team": TeamSerializer(team).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def team_add_member(request, team_id):
    """
    Add employee to team
    Requires: employee_id
    """
    try:
        team = Team.objects.get(id=team_id)
        employee_id = request.data.get('employee_id')
        
        if not employee_id:
            return Response({
                "success": False,
                "message": "employee_id required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        employee = Employee.objects.get(id=employee_id)
        
        # Check if already a member
        if TeamMember.objects.filter(team=team, employee=employee, is_active=True).exists():
            return Response({
                "success": False,
                "message": "Employee already in team"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        TeamMember.objects.create(team=team, employee=employee)
        
        return Response({
            "success": True,
            "message": "Employee added to team successfully"
        })
    
    except (Team.DoesNotExist, Employee.DoesNotExist):
        return Response({
            "success": False,
            "message": "Team or Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['DELETE'])
def team_remove_member(request, team_id, employee_id):
    """
    Remove employee from team
    """
    try:
        team_member = TeamMember.objects.get(team_id=team_id, employee_id=employee_id)
        team_member.is_active = False
        team_member.save()
        
        return Response({
            "success": True,
            "message": "Employee removed from team"
        })
    
    except TeamMember.DoesNotExist:
        return Response({
            "success": False,
            "message": "Team member not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def team_performance(request, team_id):
    """
    Get team performance analytics
    """
    try:
        team = Team.objects.get(id=team_id)
        performance = calculate_team_productivity(team_id)
        
        return Response({
            "success": True,
            "team_name": team.team_name,
            "performance": performance
        })
    
    except Team.DoesNotExist:
        return Response({
            "success": False,
            "message": "Team not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== PROJECT & TASK MANAGEMENT MODULE ====================

@api_view(['GET'])
def project_list(request):
    """
    Get all projects with optional filtering
    Query params: status, priority
    """
    projects = Project.objects.all()
    
    project_status = request.GET.get('status')
    priority = request.GET.get('priority')
    
    if project_status:
        projects = projects.filter(status=project_status)
    if priority:
        projects = projects.filter(priority=priority)
    
    serializer = ProjectListSerializer(projects, many=True)
    return Response({
        "success": True,
        "count": projects.count(),
        "projects": serializer.data
    })

@api_view(['GET'])
def project_detail(request, project_id):
    """
    Get detailed project information including tasks
    """
    try:
        project = Project.objects.get(id=project_id)
        serializer = ProjectSerializer(project)
        
        # Get project tasks
        tasks = Task.objects.filter(project=project)
        task_serializer = TaskListSerializer(tasks, many=True)
        
        return Response({
            "success": True,
            "project": serializer.data,
            "tasks": task_serializer.data
        })
    
    except Project.DoesNotExist:
        return Response({
            "success": False,
            "message": "Project not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def project_create(request):
    """
    Create a new project
    """
    serializer = ProjectCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        # Auto-generate project code if not provided
        if not serializer.validated_data.get('project_code'):
            serializer.validated_data['project_code'] = generate_project_code(
                serializer.validated_data.get('project_name')
            )
        
        project = serializer.save()
        
        return Response({
            "success": True,
            "message": "Project created successfully",
            "project": ProjectSerializer(project).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT', 'PATCH'])
def project_update(request, project_id):
    """
    Update project information
    """
    try:
        project = Project.objects.get(id=project_id)
        serializer = ProjectSerializer(project, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "message": "Project updated successfully",
                "project": serializer.data
            })
        
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    except Project.DoesNotExist:
        return Response({
            "success": False,
            "message": "Project not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def task_list(request):
    """
    Get all tasks with optional filtering
    Query params: status, priority, assigned_to, project
    """
    tasks = Task.objects.all()
    
    task_status = request.GET.get('status')
    priority = request.GET.get('priority')
    assigned_to = request.GET.get('assigned_to')
    project_id = request.GET.get('project')
    
    if task_status:
        tasks = tasks.filter(status=task_status)
    if priority:
        tasks = tasks.filter(priority=priority)
    if assigned_to:
        tasks = tasks.filter(assigned_to_id=assigned_to)
    if project_id:
        tasks = tasks.filter(project_id=project_id)
    
    serializer = TaskListSerializer(tasks, many=True)
    return Response({
        "success": True,
        "count": tasks.count(),
        "tasks": serializer.data
    })

@api_view(['GET'])
def task_detail(request, task_id):
    """
    Get detailed task information
    """
    try:
        task = Task.objects.get(id=task_id)
        serializer = TaskSerializer(task)
        return Response({
            "success": True,
            "task": serializer.data
        })
    except Task.DoesNotExist:
        return Response({
            "success": False,
            "message": "Task not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def task_create(request):
    """
    Create a new task
    """
    serializer = TaskCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        task = serializer.save()
        
        # Create notification for assigned employee
        if task.assigned_to:
            Notification.objects.create(
                recipient=task.assigned_to,
                sender=task.assigned_by,
                notification_type='task_assigned',
                title='New Task Assigned',
                message=f'You have been assigned a new task: {task.task_title}'
            )
        
        return Response({
            "success": True,
            "message": "Task created successfully",
            "task": TaskSerializer(task).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT', 'PATCH'])
def task_update(request, task_id):
    """
    Update task status and progress
    """
    try:
        task = Task.objects.get(id=task_id)
        serializer = TaskUpdateSerializer(task, data=request.data, partial=True)
        
        if serializer.is_valid():
            # If status is completed, set completed_date
            if serializer.validated_data.get('status') == 'completed':
                serializer.validated_data['completed_date'] = timezone.now().date()
            
            serializer.save()
            return Response({
                "success": True,
                "message": "Task updated successfully",
                "task": TaskSerializer(task).data
            })
        
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    except Task.DoesNotExist:
        return Response({
            "success": False,
            "message": "Task not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def task_statistics(request):
    """
    Get task statistics
    Query params: employee_id (optional)
    """
    employee_id = request.GET.get('employee_id')
    stats = get_task_statistics(employee_id)
    
    return Response({
        "success": True,
        "statistics": stats
    })


# ==================== ATTENDANCE MODULE ====================

@api_view(['POST'])
def attendance_checkin(request):
    """
    Employee check-in
    Requires: employee_id
    """
    employee_id = request.data.get('employee_id')
    
    if not employee_id:
        return Response({
            "success": False,
            "message": "employee_id required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        employee = Employee.objects.get(id=employee_id)
        today = timezone.now().date()
        
        # Check if already checked in today
        attendance, created = Attendance.objects.get_or_create(
            employee=employee,
            date=today,
            defaults={
                'check_in_time': timezone.now().time(),
                'status': 'present'
            }
        )
        
        if not created:
            return Response({
                "success": False,
                "message": "Already checked in today"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        return Response({
            "success": True,
            "message": "Check-in successful",
            "attendance": AttendanceSerializer(attendance).data
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def attendance_checkout(request):
    """
    Employee check-out
    Requires: employee_id
    """
    employee_id = request.data.get('employee_id')
    
    if not employee_id:
        return Response({
            "success": False,
            "message": "employee_id required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        employee = Employee.objects.get(id=employee_id)
        today = timezone.now().date()
        
        attendance = Attendance.objects.get(employee=employee, date=today)
        
        if attendance.check_out_time:
            return Response({
                "success": False,
                "message": "Already checked out today"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        attendance.check_out_time = timezone.now().time()
        
        # Calculate working hours
        if attendance.check_in_time:
            check_in = datetime.combine(today, attendance.check_in_time)
            check_out = datetime.combine(today, attendance.check_out_time)
            working_hours = (check_out - check_in).total_seconds() / 3600
            attendance.working_hours = round(working_hours, 2)
        
        attendance.save()
        
        return Response({
            "success": True,
            "message": "Check-out successful",
            "attendance": AttendanceSerializer(attendance).data
        })
    
    except Attendance.DoesNotExist:
        return Response({
            "success": False,
            "message": "No check-in record found for today"
        }, status=status.HTTP_404_NOT_FOUND)
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def attendance_list(request):
    """
    Get attendance records with filtering
    Query params: employee_id, start_date, end_date, status
    """
    attendance = Attendance.objects.all()
    
    employee_id = request.GET.get('employee_id')
    start_date = request.GET.get('start_date')
    end_date = request.GET.get('end_date')
    attendance_status = request.GET.get('status')
    
    if employee_id:
        attendance = attendance.filter(employee_id=employee_id)
    if start_date:
        attendance = attendance.filter(date__gte=start_date)
    if end_date:
        attendance = attendance.filter(date__lte=end_date)
    if attendance_status:
        attendance = attendance.filter(status=attendance_status)
    
    serializer = AttendanceListSerializer(attendance, many=True)
    return Response({
        "success": True,
        "count": attendance.count(),
        "attendance": serializer.data
    })

@api_view(['GET'])
def attendance_statistics(request):
    """
    Get attendance statistics
    Query params: start_date, end_date
    """
    start_date = request.GET.get('start_date')
    end_date = request.GET.get('end_date')
    
    if start_date:
        start_date = datetime.strptime(start_date, '%Y-%m-%d').date()
    if end_date:
        end_date = datetime.strptime(end_date, '%Y-%m-%d').date()
    
    stats = get_attendance_statistics(start_date, end_date)
    
    return Response({
        "success": True,
        "statistics": stats
    })

@api_view(['GET'])
def attendance_report(request):
    """
    Generate attendance report for employee
    Query params: employee_id, month, year
    """
    employee_id = request.GET.get('employee_id')
    month = request.GET.get('month', timezone.now().month)
    year = request.GET.get('year', timezone.now().year)
    
    if not employee_id:
        return Response({
            "success": False,
            "message": "employee_id required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        employee = Employee.objects.get(id=employee_id)
        
        attendance = Attendance.objects.filter(
            employee=employee,
            date__month=month,
            date__year=year
        )
        
        total_days = attendance.count()
        present_days = attendance.filter(status='present').count()
        absent_days = attendance.filter(status='absent').count()
        
        return Response({
            "success": True,
            "employee": employee.name,
            "month": month,
            "year": year,
            "total_days": total_days,
            "present_days": present_days,
            "absent_days": absent_days,
            "attendance_percentage": round((present_days / total_days * 100) if total_days > 0 else 0, 2),
            "records": AttendanceSerializer(attendance, many=True).data
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== LEAVE MANAGEMENT MODULE ====================

@api_view(['GET'])
def leave_request_list(request):
    """
    Get all leave requests with filtering
    Query params: employee_id, status
    """
    leave_requests = LeaveRequest.objects.all()
    
    employee_id = request.GET.get('employee_id')
    leave_status = request.GET.get('status')
    
    if employee_id:
        leave_requests = leave_requests.filter(employee_id=employee_id)
    if leave_status:
        leave_requests = leave_requests.filter(status=leave_status)
    
    serializer = LeaveRequestSerializer(leave_requests, many=True)
    return Response({
        "success": True,
        "count": leave_requests.count(),
        "leave_requests": serializer.data
    })

@api_view(['POST'])
def leave_request_create(request):
    """
    Create a new leave request
    """
    serializer = LeaveRequestCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        leave_request = serializer.save()
        
        return Response({
            "success": True,
            "message": "Leave request submitted successfully",
            "leave_request": LeaveRequestSerializer(leave_request).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def leave_request_approve(request, leave_id):
    """
    Approve a leave request
    Requires: approved_by (employee_id)
    """
    try:
        leave_request = LeaveRequest.objects.get(id=leave_id)
        approved_by_id = request.data.get('approved_by')
        
        if not approved_by_id:
            return Response({
                "success": False,
                "message": "approved_by required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        approved_by = Employee.objects.get(id=approved_by_id)
        
        leave_request.status = 'approved'
        leave_request.approved_by = approved_by
        leave_request.approval_date = timezone.now()
        leave_request.save()
        
        # Create notification
        Notification.objects.create(
            recipient=leave_request.employee,
            sender=approved_by,
            notification_type='leave_status',
            title='Leave Request Approved',
            message=f'Your leave request from {leave_request.start_date} to {leave_request.end_date} has been approved'
        )
        
        return Response({
            "success": True,
            "message": "Leave request approved",
            "leave_request": LeaveRequestSerializer(leave_request).data
        })
    
    except (LeaveRequest.DoesNotExist, Employee.DoesNotExist):
        return Response({
            "success": False,
            "message": "Leave request or approver not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def leave_request_reject(request, leave_id):
    """
    Reject a leave request
    Requires: approved_by, rejection_reason
    """
    try:
        leave_request = LeaveRequest.objects.get(id=leave_id)
        approved_by_id = request.data.get('approved_by')
        rejection_reason = request.data.get('rejection_reason')
        
        if not approved_by_id or not rejection_reason:
            return Response({
                "success": False,
                "message": "approved_by and rejection_reason required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        approved_by = Employee.objects.get(id=approved_by_id)
        
        leave_request.status = 'rejected'
        leave_request.approved_by = approved_by
        leave_request.rejection_reason = rejection_reason
        leave_request.approval_date = timezone.now()
        leave_request.save()
        
        # Create notification
        Notification.objects.create(
            recipient=leave_request.employee,
            sender=approved_by,
            notification_type='leave_status',
            title='Leave Request Rejected',
            message=f'Your leave request has been rejected. Reason: {rejection_reason}'
        )
        
        return Response({
            "success": True,
            "message": "Leave request rejected",
            "leave_request": LeaveRequestSerializer(leave_request).data
        })
    
    except (LeaveRequest.DoesNotExist, Employee.DoesNotExist):
        return Response({
            "success": False,
            "message": "Leave request or approver not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== NOTIFICATION & COMMUNICATION MODULE ====================

@api_view(['GET'])
def notification_list(request):
    """
    Get notifications for an employee
    Query params: employee_id, is_read
    """
    employee_id = request.GET.get('employee_id')
    
    if not employee_id:
        return Response({
            "success": False,
            "message": "employee_id required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    notifications = Notification.objects.filter(recipient_id=employee_id)
    
    is_read = request.GET.get('is_read')
    if is_read is not None:
        notifications = notifications.filter(is_read=(is_read.lower() == 'true'))
    
    serializer = NotificationListSerializer(notifications, many=True)
    return Response({
        "success": True,
        "count": notifications.count(),
        "unread_count": notifications.filter(is_read=False).count(),
        "notifications": serializer.data
    })

@api_view(['POST'])
def notification_create(request):
    """
    Create a new notification/announcement
    """
    serializer = NotificationCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        notification = serializer.save()
        
        return Response({
            "success": True,
            "message": "Notification created successfully",
            "notification": NotificationSerializer(notification).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def notification_mark_read(request, notification_id):
    """
    Mark notification as read
    """
    try:
        notification = Notification.objects.get(id=notification_id)
        notification.is_read = True
        notification.read_at = timezone.now()
        notification.save()
        
        return Response({
            "success": True,
            "message": "Notification marked as read"
        })
    
    except Notification.DoesNotExist:
        return Response({
            "success": False,
            "message": "Notification not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def notification_broadcast(request):
    """
    Send notification to all employees or specific role
    Requires: title, message, notification_type, sender_id
    Optional: role (to filter recipients)
    """
    title = request.data.get('title')
    message = request.data.get('message')
    notification_type = request.data.get('notification_type', 'announcement')
    sender_id = request.data.get('sender_id')
    role = request.data.get('role')
    
    if not all([title, message, sender_id]):
        return Response({
            "success": False,
            "message": "title, message, and sender_id required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        sender = Employee.objects.get(id=sender_id)
        
        # Get recipients
        recipients = Employee.objects.filter(is_active=True)
        if role:
            recipients = recipients.filter(role=role)
        
        # Create notifications for all recipients
        notifications = []
        for recipient in recipients:
            notification = Notification.objects.create(
                recipient=recipient,
                sender=sender,
                notification_type=notification_type,
                title=title,
                message=message
            )
            notifications.append(notification)
        
        return Response({
            "success": True,
            "message": f"Notification sent to {len(notifications)} employees",
            "count": len(notifications)
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Sender not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== REPORT MODULE ====================

@api_view(['GET'])
def report_list(request):
    """
    Get all reports with filtering
    Query params: report_type, generated_by
    """
    reports = Report.objects.all()
    
    report_type = request.GET.get('report_type')
    generated_by = request.GET.get('generated_by')
    
    if report_type:
        reports = reports.filter(report_type=report_type)
    if generated_by:
        reports = reports.filter(generated_by_id=generated_by)
    
    serializer = ReportSerializer(reports, many=True)
    return Response({
        "success": True,
        "count": reports.count(),
        "reports": serializer.data
    })

@api_view(['POST'])
def report_generate(request):
    """
    Generate a new report
    Requires: report_title, report_type, generated_by
    Optional: start_date, end_date
    """
    report_type = request.data.get('report_type')
    generated_by_id = request.data.get('generated_by')
    report_title = request.data.get('report_title')
    start_date = request.data.get('start_date')
    end_date = request.data.get('end_date')
    
    if not all([report_type, generated_by_id, report_title]):
        return Response({
            "success": False,
            "message": "report_type, generated_by, and report_title required"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        generated_by = Employee.objects.get(id=generated_by_id)
        
        # Generate report data based on type
        report_data = {}
        
        if report_type == 'employee':
            report_data = get_employee_statistics()
        elif report_type == 'attendance':
            if start_date:
                start_date = datetime.strptime(start_date, '%Y-%m-%d').date()
            if end_date:
                end_date = datetime.strptime(end_date, '%Y-%m-%d').date()
            report_data = get_attendance_statistics(start_date, end_date)
        elif report_type == 'productivity':
            report_data = {
                'task_stats': get_task_statistics(),
                'project_stats': get_project_statistics()
            }
        elif report_type == 'project':
            report_data = get_project_statistics()
        
        # Create report
        report = Report.objects.create(
            report_title=report_title,
            report_type=report_type,
            generated_by=generated_by,
            report_data=report_data,
            start_date=start_date,
            end_date=end_date
        )
        
        return Response({
            "success": True,
            "message": "Report generated successfully",
            "report": ReportSerializer(report).data
        }, status=status.HTTP_201_CREATED)
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def report_download(request, report_id):
    """
    Download report (returns report data for frontend to process)
    """
    try:
        report = Report.objects.get(id=report_id)
        serializer = ReportSerializer(report)
        
        return Response({
            "success": True,
            "report": serializer.data
        })
    
    except Report.DoesNotExist:
        return Response({
            "success": False,
            "message": "Report not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== JOB OPENING & APPLICATION MODULE ====================

@api_view(['GET'])
def job_opening_list(request):
    """
    Get all job openings
    Query params: status, department
    """
    job_openings = JobOpening.objects.all()
    
    job_status = request.GET.get('status')
    department = request.GET.get('department')
    
    if job_status:
        job_openings = job_openings.filter(status=job_status)
    if department:
        job_openings = job_openings.filter(department=department)
    
    serializer = JobOpeningListSerializer(job_openings, many=True)
    return Response({
        "success": True,
        "count": job_openings.count(),
        "job_openings": serializer.data
    })

@api_view(['GET'])
def job_opening_detail(request, job_id):
    """
    Get detailed job opening information
    """
    try:
        job_opening = JobOpening.objects.get(id=job_id)
        serializer = JobOpeningSerializer(job_opening)
        return Response({
            "success": True,
            "job_opening": serializer.data
        })
    except JobOpening.DoesNotExist:
        return Response({
            "success": False,
            "message": "Job opening not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def job_opening_create(request):
    """
    Create a new job opening
    """
    serializer = JobOpeningCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        # Auto-generate job code if not provided
        if not serializer.validated_data.get('job_code'):
            serializer.validated_data['job_code'] = generate_job_code(
                serializer.validated_data.get('department')
            )
        
        job_opening = serializer.save()
        
        return Response({
            "success": True,
            "message": "Job opening created successfully",
            "job_opening": JobOpeningSerializer(job_opening).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def job_application_submit(request):
    """
    Submit a job application
    """
    serializer = JobApplicationCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        application = serializer.save()
        
        return Response({
            "success": True,
            "message": "Application submitted successfully",
            "application": JobApplicationSerializer(application).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def job_application_list(request):
    """
    Get all job applications
    Query params: job_opening, status, applicant
    """
    applications = JobApplication.objects.all()
    
    job_opening_id = request.GET.get('job_opening')
    app_status = request.GET.get('status')
    applicant_id = request.GET.get('applicant')
    
    if job_opening_id:
        applications = applications.filter(job_opening_id=job_opening_id)
    if app_status:
        applications = applications.filter(status=app_status)
    if applicant_id:
        applications = applications.filter(applicant_id=applicant_id)
    
    serializer = JobApplicationSerializer(applications, many=True)
    return Response({
        "success": True,
        "count": applications.count(),
        "applications": serializer.data
    })

@api_view(['PUT', 'PATCH'])
def job_application_update_status(request, application_id):
    """
    Update job application status
    """
    try:
        application = JobApplication.objects.get(id=application_id)
        serializer = JobApplicationStatusSerializer(application, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "message": "Application status updated",
                "application": JobApplicationSerializer(application).data
            })
        
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    except JobApplication.DoesNotExist:
        return Response({
            "success": False,
            "message": "Application not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== PROFILE MODULE ====================

@api_view(['GET'])
def profile_view(request, employee_id):
    """
    View employee profile
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        serializer = EmployeeProfileSerializer(employee)
        return Response({
            "success": True,
            "profile": serializer.data
        })
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['PUT', 'PATCH'])
def profile_update(request, employee_id):
    """
    Update employee profile
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        serializer = EmployeeProfileSerializer(employee, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "message": "Profile updated successfully",
                "profile": serializer.data
            })
        
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def profile_change_password(request, employee_id):
    """
    Change employee password
    Requires: old_password, new_password
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        old_password = request.data.get('old_password')
        new_password = request.data.get('new_password')
        
        if not all([old_password, new_password]):
            return Response({
                "success": False,
                "message": "old_password and new_password required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Verify old password
        if employee.password != old_password:
            return Response({
                "success": False,
                "message": "Incorrect old password"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Update password
        employee.password = new_password
        employee.save()
        
        # Log security event
        log_security_event(employee, 'password_change', 'Password changed successfully', request)
        
        return Response({
            "success": True,
            "message": "Password changed successfully"
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def profile_upload_image(request, employee_id):
    """
    Upload profile image
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        
        if 'profile_image' not in request.FILES:
            return Response({
                "success": False,
                "message": "profile_image file required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        employee.profile_image = request.FILES['profile_image']
        employee.save()
        
        return Response({
            "success": True,
            "message": "Profile image uploaded successfully",
            "profile_image_url": employee.profile_image.url if employee.profile_image else None
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def profile_upload_resume(request, employee_id):
    """
    Upload resume
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        
        if 'resume' not in request.FILES:
            return Response({
                "success": False,
                "message": "resume file required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        employee.resume = request.FILES['resume']
        employee.save()
        
        return Response({
            "success": True,
            "message": "Resume uploaded successfully",
            "resume_url": employee.resume.url if employee.resume else None
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ==================== DASHBOARD MODULES ====================

@api_view(['GET'])
def admin_dashboard(request):
    """
    Admin dashboard - Get all admin dashboard metrics
    """
    dashboard_data = get_admin_dashboard_data()
    
    return Response({
        "success": True,
        "dashboard": dashboard_data
    })

@api_view(['GET'])
def management_dashboard(request):
    """
    Management dashboard - Get all management dashboard metrics
    """
    dashboard_data = get_management_dashboard_data()
    
    return Response({
        "success": True,
        "dashboard": dashboard_data
    })

@api_view(['GET'])
def user_dashboard(request, employee_id):
    """
    User dashboard - Get user-specific dashboard metrics
    """
    try:
        employee = Employee.objects.get(id=employee_id)
        dashboard_data = get_user_dashboard_data(employee_id)
        
        return Response({
            "success": True,
            "employee": employee.name,
            "dashboard": dashboard_data
        })
    
    except Employee.DoesNotExist:
        return Response({
            "success": False,
            "message": "Employee not found"
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def productivity_analytics(request):
    """
    Get productivity analytics
    Query params: employee_id (optional), team_id (optional)
    """
    employee_id = request.GET.get('employee_id')
    team_id = request.GET.get('team_id')
    
    if employee_id:
        productivity = calculate_employee_productivity(employee_id)
        return Response({
            "success": True,
            "type": "employee",
            "productivity": productivity
        })
    elif team_id:
        productivity = calculate_team_productivity(team_id)
        return Response({
            "success": True,
            "type": "team",
            "productivity": productivity
        })
    else:
        return Response({
            "success": False,
            "message": "employee_id or team_id required"
        }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def company_analytics(request):
    """
    Get company-wide analytics for management
    """
    analytics = {
        'employee_stats': get_employee_statistics(),
        'project_stats': get_project_statistics(),
        'attendance_stats': get_attendance_statistics(),
        'task_stats': get_task_statistics(),
        'leave_stats': get_leave_statistics(),
    }
    
    return Response({
        "success": True,
        "analytics": analytics
    })


# ==================== SECURITY & MONITORING MODULE ====================

@api_view(['GET'])
def security_logs(request):
    """
    Get security logs with filtering
    Query params: employee_id, action_type, is_suspicious, start_date, end_date
    """
    logs = SecurityLog.objects.all()
    
    employee_id = request.GET.get('employee_id')
    action_type = request.GET.get('action_type')
    is_suspicious = request.GET.get('is_suspicious')
    start_date = request.GET.get('start_date')
    end_date = request.GET.get('end_date')
    
    if employee_id:
        logs = logs.filter(employee_id=employee_id)
    if action_type:
        logs = logs.filter(action_type=action_type)
    if is_suspicious is not None:
        logs = logs.filter(is_suspicious=(is_suspicious.lower() == 'true'))
    if start_date:
        logs = logs.filter(created_at__date__gte=start_date)
    if end_date:
        logs = logs.filter(created_at__date__lte=end_date)
    
    serializer = SecurityLogSerializer(logs, many=True)
    return Response({
        "success": True,
        "count": logs.count(),
        "logs": serializer.data
    })

@api_view(['POST'])
def security_log_create(request):
    """
    Create a security log entry
    """
    serializer = SecurityLogCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        log = serializer.save()
        
        return Response({
            "success": True,
            "message": "Security log created",
            "log": SecurityLogSerializer(log).data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def security_alerts(request):
    """
    Get suspicious security alerts
    """
    alerts = SecurityLog.objects.filter(is_suspicious=True).order_by('-created_at')[:50]
    serializer = SecurityLogSerializer(alerts, many=True)
    
    return Response({
        "success": True,
        "count": alerts.count(),
        "alerts": serializer.data
    })

@api_view(['GET'])
def activity_monitoring(request):
    """
    Get recent activity logs for monitoring
    Query params: limit (default 100)
    """
    limit = int(request.GET.get('limit', 100))
    
    recent_activities = SecurityLog.objects.all().order_by('-created_at')[:limit]
    serializer = SecurityLogSerializer(recent_activities, many=True)
    
    return Response({
        "success": True,
        "count": recent_activities.count(),
        "activities": serializer.data
    })

