from django.db import models
from django.utils import timezone

# ==================== EMPLOYEE MODEL (EXTENDED) ====================
class Employee(models.Model):
    """
    Core Employee model - Extended with all enterprise fields
    Maintains backward compatibility with existing login system
    """
    
    ROLE_CHOICES = (
        ('management', 'Management'),
        ('admin', 'Admin'),
        ('user', 'User'),
    )
    
    GENDER_CHOICES = (
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
    )
    
    EMPLOYMENT_TYPE_CHOICES = (
        ('full_time', 'Full Time'),
        ('part_time', 'Part Time'),
        ('contract', 'Contract'),
        ('intern', 'Intern'),
    )
    
    # ===== EXISTING FIELDS (DO NOT MODIFY) =====
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=100)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    
    # ===== EXTENDED FIELDS =====
    employee_id = models.CharField(max_length=20, unique=True, null=True, blank=True)
    full_name = models.CharField(max_length=200, null=True, blank=True)
    username = models.CharField(max_length=100, unique=True, null=True, blank=True)
    phone = models.CharField(max_length=15, null=True, blank=True)
    dob = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES, null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    
    # Professional Details
    department = models.CharField(max_length=100, null=True, blank=True)
    designation = models.CharField(max_length=100, null=True, blank=True)
    joining_date = models.DateField(null=True, blank=True)
    employment_type = models.CharField(max_length=20, choices=EMPLOYMENT_TYPE_CHOICES, null=True, blank=True)
    experience = models.IntegerField(default=0, help_text="Years of experience")
    skills = models.TextField(null=True, blank=True, help_text="Comma-separated skills")
    
    # Team & Project
    team_name = models.CharField(max_length=100, null=True, blank=True)
    assigned_project = models.CharField(max_length=200, null=True, blank=True)
    
    # Files
    profile_image = models.ImageField(upload_to='profiles/', null=True, blank=True)
    resume = models.FileField(upload_to='resumes/', null=True, blank=True)
    
    # Metadata
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Employee'
        verbose_name_plural = 'Employees'
    
    def __str__(self):
        return self.email


# ==================== TEAM MODEL ====================
class Team(models.Model):
    """
    Team management - Groups employees into teams
    """
    team_name = models.CharField(max_length=100, unique=True)
    team_lead = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='led_teams')
    description = models.TextField(null=True, blank=True)
    department = models.CharField(max_length=100, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['team_name']
    
    def __str__(self):
        return self.team_name


# ==================== TEAM MEMBER MODEL ====================
class TeamMember(models.Model):
    """
    Many-to-many relationship between Teams and Employees
    """
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name='members')
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='team_memberships')
    joined_date = models.DateField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        unique_together = ('team', 'employee')
        ordering = ['-joined_date']
    
    def __str__(self):
        return f"{self.employee.name} - {self.team.team_name}"


# ==================== PROJECT MODEL ====================
class Project(models.Model):
    """
    Project tracking and management
    """
    STATUS_CHOICES = (
        ('planning', 'Planning'),
        ('in_progress', 'In Progress'),
        ('on_hold', 'On Hold'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )
    
    PRIORITY_CHOICES = (
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('critical', 'Critical'),
    )
    
    project_name = models.CharField(max_length=200)
    project_code = models.CharField(max_length=50, unique=True)
    description = models.TextField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='planning')
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='medium')
    
    # Dates
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    deadline = models.DateField(null=True, blank=True)
    
    # Assignment
    project_manager = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='managed_projects')
    team = models.ForeignKey(Team, on_delete=models.SET_NULL, null=True, blank=True, related_name='projects')
    
    # Progress
    completion_percentage = models.IntegerField(default=0)
    budget = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.project_name


# ==================== TASK MODEL ====================
class Task(models.Model):
    """
    Task management - Individual tasks within projects
    """
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('in_progress', 'In Progress'),
        ('review', 'Under Review'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )
    
    PRIORITY_CHOICES = (
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('urgent', 'Urgent'),
    )
    
    task_title = models.CharField(max_length=200)
    task_description = models.TextField(null=True, blank=True)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='tasks')
    assigned_to = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='assigned_tasks')
    assigned_by = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='created_tasks')
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='medium')
    
    # Dates
    start_date = models.DateField(null=True, blank=True)
    due_date = models.DateField(null=True, blank=True)
    completed_date = models.DateField(null=True, blank=True)
    
    # Progress
    progress_percentage = models.IntegerField(default=0)
    estimated_hours = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    actual_hours = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.task_title


# ==================== ATTENDANCE MODEL ====================
class Attendance(models.Model):
    """
    Daily attendance tracking with check-in/check-out
    """
    STATUS_CHOICES = (
        ('present', 'Present'),
        ('absent', 'Absent'),
        ('half_day', 'Half Day'),
        ('on_leave', 'On Leave'),
        ('work_from_home', 'Work From Home'),
    )
    
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='attendance_records')
    date = models.DateField(default=timezone.now)
    check_in_time = models.TimeField(null=True, blank=True)
    check_out_time = models.TimeField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='present')
    working_hours = models.DecimalField(max_digits=4, decimal_places=2, null=True, blank=True)
    notes = models.TextField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ('employee', 'date')
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.employee.name} - {self.date}"


# ==================== LEAVE REQUEST MODEL ====================
class LeaveRequest(models.Model):
    """
    Employee leave management system
    """
    LEAVE_TYPE_CHOICES = (
        ('sick', 'Sick Leave'),
        ('casual', 'Casual Leave'),
        ('annual', 'Annual Leave'),
        ('maternity', 'Maternity Leave'),
        ('paternity', 'Paternity Leave'),
        ('unpaid', 'Unpaid Leave'),
    )
    
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('cancelled', 'Cancelled'),
    )
    
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='leave_requests')
    leave_type = models.CharField(max_length=20, choices=LEAVE_TYPE_CHOICES)
    start_date = models.DateField()
    end_date = models.DateField()
    total_days = models.IntegerField()
    reason = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    approved_by = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, blank=True, related_name='approved_leaves')
    approval_date = models.DateTimeField(null=True, blank=True)
    rejection_reason = models.TextField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.employee.name} - {self.leave_type} ({self.start_date} to {self.end_date})"


# ==================== REPORT MODEL ====================
class Report(models.Model):
    """
    Various reports generated by employees/admins/management
    """
    REPORT_TYPE_CHOICES = (
        ('employee', 'Employee Report'),
        ('attendance', 'Attendance Report'),
        ('productivity', 'Productivity Report'),
        ('project', 'Project Report'),
        ('financial', 'Financial Report'),
        ('performance', 'Performance Report'),
    )
    
    report_title = models.CharField(max_length=200)
    report_type = models.CharField(max_length=20, choices=REPORT_TYPE_CHOICES)
    generated_by = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='generated_reports')
    report_data = models.JSONField(null=True, blank=True)
    file = models.FileField(upload_to='reports/', null=True, blank=True)
    
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.report_title


# ==================== NOTIFICATION MODEL ====================
class Notification(models.Model):
    """
    Internal notification system for communication
    """
    NOTIFICATION_TYPE_CHOICES = (
        ('announcement', 'Announcement'),
        ('task_assigned', 'Task Assigned'),
        ('leave_status', 'Leave Status'),
        ('project_update', 'Project Update'),
        ('system', 'System Notification'),
        ('reminder', 'Reminder'),
    )
    
    recipient = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='notifications')
    sender = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, blank=True, related_name='sent_notifications')
    
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPE_CHOICES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    
    is_read = models.BooleanField(default=False)
    read_at = models.DateTimeField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.recipient.name}"


# ==================== SECURITY LOG MODEL ====================
class SecurityLog(models.Model):
    """
    Security and activity monitoring logs
    """
    ACTION_TYPE_CHOICES = (
        ('login', 'Login'),
        ('logout', 'Logout'),
        ('failed_login', 'Failed Login'),
        ('password_change', 'Password Change'),
        ('data_access', 'Data Access'),
        ('data_modification', 'Data Modification'),
        ('permission_change', 'Permission Change'),
        ('suspicious_activity', 'Suspicious Activity'),
    )
    
    employee = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='security_logs')
    action_type = models.CharField(max_length=30, choices=ACTION_TYPE_CHOICES)
    description = models.TextField()
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(null=True, blank=True)
    
    is_suspicious = models.BooleanField(default=False)
    severity = models.CharField(max_length=20, default='low')  # low, medium, high, critical
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.action_type} - {self.employee.name if self.employee else 'Unknown'}"


# ==================== JOB OPENING MODEL ====================
class JobOpening(models.Model):
    """
    Job postings for internal/external hiring
    """
    STATUS_CHOICES = (
        ('open', 'Open'),
        ('closed', 'Closed'),
        ('on_hold', 'On Hold'),
    )
    
    job_title = models.CharField(max_length=200)
    job_code = models.CharField(max_length=50, unique=True)
    department = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    employment_type = models.CharField(max_length=20, choices=Employee.EMPLOYMENT_TYPE_CHOICES)
    
    description = models.TextField()
    requirements = models.TextField()
    responsibilities = models.TextField()
    
    experience_required = models.IntegerField(help_text="Years of experience")
    salary_range = models.CharField(max_length=100, null=True, blank=True)
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    posted_by = models.ForeignKey(Employee, on_delete=models.SET_NULL, null=True, related_name='posted_jobs')
    
    posted_date = models.DateField(auto_now_add=True)
    closing_date = models.DateField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.job_title


# ==================== JOB APPLICATION MODEL ====================
class JobApplication(models.Model):
    """
    Applications submitted for job openings
    """
    STATUS_CHOICES = (
        ('submitted', 'Submitted'),
        ('under_review', 'Under Review'),
        ('shortlisted', 'Shortlisted'),
        ('interview_scheduled', 'Interview Scheduled'),
        ('selected', 'Selected'),
        ('rejected', 'Rejected'),
    )
    
    job_opening = models.ForeignKey(JobOpening, on_delete=models.CASCADE, related_name='applications')
    applicant = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='job_applications', null=True, blank=True)
    
    # Applicant Details (for external candidates)
    applicant_name = models.CharField(max_length=200)
    applicant_email = models.EmailField()
    applicant_phone = models.CharField(max_length=15)
    
    resume = models.FileField(upload_to='applications/')
    cover_letter = models.TextField(null=True, blank=True)
    
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='submitted')
    notes = models.TextField(null=True, blank=True)
    
    applied_date = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-applied_date']
    
    def __str__(self):
        return f"{self.applicant_name} - {self.job_opening.job_title}"