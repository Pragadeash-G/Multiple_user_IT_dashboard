from rest_framework import serializers
from .models import (
    Employee, Team, TeamMember, Project, Task, Attendance,
    LeaveRequest, Report, Notification, SecurityLog, JobOpening, JobApplication
)

# ==================== EMPLOYEE SERIALIZERS ====================

class EmployeeSerializer(serializers.ModelSerializer):
    """
    Full employee serializer with all fields
    Used for detailed employee information
    """
    class Meta:
        model = Employee
        fields = '__all__'
        extra_kwargs = {
            'password': {'write_only': True}  # Never expose password in responses
        }
    
    def validate_email(self, value):
        """Validate email domain for role-based access"""
        if not any(value.endswith(domain) for domain in ['@management.com', '@admin.com', '@user.com']):
            raise serializers.ValidationError("Email must end with @management.com, @admin.com, or @user.com")
        return value


class EmployeeListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for employee lists
    Excludes sensitive information
    """
    class Meta:
        model = Employee
        fields = ['id', 'employee_id', 'name', 'full_name', 'email', 'role', 
                  'department', 'designation', 'phone', 'profile_image', 'is_active']


class EmployeeCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating new employees
    Includes validation logic
    """
    class Meta:
        model = Employee
        fields = ['name', 'email', 'password', 'role', 'employee_id', 'full_name', 
                  'username', 'phone', 'dob', 'gender', 'address', 'department', 
                  'designation', 'joining_date', 'employment_type', 'experience', 
                  'skills', 'team_name', 'assigned_project', 'profile_image', 'resume']
        extra_kwargs = {
            'password': {'write_only': True}
        }
    
    def validate_employee_id(self, value):
        """Ensure employee ID is unique"""
        if value and Employee.objects.filter(employee_id=value).exists():
            raise serializers.ValidationError("Employee ID already exists")
        return value


class EmployeeUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating employee information
    Excludes password and email (handled separately)
    """
    class Meta:
        model = Employee
        exclude = ['password', 'email', 'created_at']


class EmployeeProfileSerializer(serializers.ModelSerializer):
    """
    Serializer for employee profile view/update
    """
    class Meta:
        model = Employee
        fields = ['id', 'name', 'full_name', 'email', 'employee_id', 'phone', 
                  'dob', 'gender', 'address', 'department', 'designation', 
                  'joining_date', 'employment_type', 'experience', 'skills', 
                  'team_name', 'assigned_project', 'profile_image', 'resume']


# ==================== TEAM SERIALIZERS ====================

class TeamMemberSerializer(serializers.ModelSerializer):
    """
    Serializer for team member details
    """
    employee_name = serializers.CharField(source='employee.name', read_only=True)
    employee_email = serializers.CharField(source='employee.email', read_only=True)
    employee_designation = serializers.CharField(source='employee.designation', read_only=True)
    
    class Meta:
        model = TeamMember
        fields = '__all__'


class TeamSerializer(serializers.ModelSerializer):
    """
    Full team serializer with member details
    """
    team_lead_name = serializers.CharField(source='team_lead.name', read_only=True)
    members = TeamMemberSerializer(many=True, read_only=True)
    member_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Team
        fields = '__all__'
    
    def get_member_count(self, obj):
        """Calculate total active members"""
        return obj.members.filter(is_active=True).count()


class TeamCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating teams
    """
    class Meta:
        model = Team
        fields = ['team_name', 'team_lead', 'description', 'department']


# ==================== PROJECT SERIALIZERS ====================

class ProjectSerializer(serializers.ModelSerializer):
    """
    Full project serializer
    """
    project_manager_name = serializers.CharField(source='project_manager.name', read_only=True)
    team_name = serializers.CharField(source='team.team_name', read_only=True)
    task_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Project
        fields = '__all__'
    
    def get_task_count(self, obj):
        """Count total tasks in project"""
        return obj.tasks.count()


class ProjectListSerializer(serializers.ModelSerializer):
    """
    Lightweight project list serializer
    """
    project_manager_name = serializers.CharField(source='project_manager.name', read_only=True)
    
    class Meta:
        model = Project
        fields = ['id', 'project_name', 'project_code', 'status', 'priority', 
                  'start_date', 'deadline', 'completion_percentage', 'project_manager_name']


class ProjectCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating projects
    """
    class Meta:
        model = Project
        fields = ['project_name', 'project_code', 'description', 'status', 'priority',
                  'start_date', 'end_date', 'deadline', 'project_manager', 'team', 'budget']
    
    def validate_project_code(self, value):
        """Ensure project code is unique"""
        if Project.objects.filter(project_code=value).exists():
            raise serializers.ValidationError("Project code already exists")
        return value


# ==================== TASK SERIALIZERS ====================

class TaskSerializer(serializers.ModelSerializer):
    """
    Full task serializer
    """
    assigned_to_name = serializers.CharField(source='assigned_to.name', read_only=True)
    assigned_by_name = serializers.CharField(source='assigned_by.name', read_only=True)
    project_name = serializers.CharField(source='project.project_name', read_only=True)
    
    class Meta:
        model = Task
        fields = '__all__'


class TaskListSerializer(serializers.ModelSerializer):
    """
    Lightweight task list serializer
    """
    assigned_to_name = serializers.CharField(source='assigned_to.name', read_only=True)
    project_name = serializers.CharField(source='project.project_name', read_only=True)
    
    class Meta:
        model = Task
        fields = ['id', 'task_title', 'project_name', 'assigned_to_name', 
                  'status', 'priority', 'due_date', 'progress_percentage']


class TaskCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating tasks
    """
    class Meta:
        model = Task
        fields = ['task_title', 'task_description', 'project', 'assigned_to', 
                  'assigned_by', 'status', 'priority', 'start_date', 'due_date', 
                  'estimated_hours']


class TaskUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating task status and progress
    """
    class Meta:
        model = Task
        fields = ['status', 'progress_percentage', 'actual_hours', 'completed_date']


# ==================== ATTENDANCE SERIALIZERS ====================

class AttendanceSerializer(serializers.ModelSerializer):
    """
    Full attendance serializer
    """
    employee_name = serializers.CharField(source='employee.name', read_only=True)
    employee_id = serializers.CharField(source='employee.employee_id', read_only=True)
    
    class Meta:
        model = Attendance
        fields = '__all__'


class AttendanceCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for check-in/check-out
    """
    class Meta:
        model = Attendance
        fields = ['employee', 'date', 'check_in_time', 'check_out_time', 'status', 'notes']


class AttendanceListSerializer(serializers.ModelSerializer):
    """
    Lightweight attendance list
    """
    employee_name = serializers.CharField(source='employee.name', read_only=True)
    
    class Meta:
        model = Attendance
        fields = ['id', 'employee_name', 'date', 'check_in_time', 
                  'check_out_time', 'status', 'working_hours']


# ==================== LEAVE REQUEST SERIALIZERS ====================

class LeaveRequestSerializer(serializers.ModelSerializer):
    """
    Full leave request serializer
    """
    employee_name = serializers.CharField(source='employee.name', read_only=True)
    approved_by_name = serializers.CharField(source='approved_by.name', read_only=True)
    
    class Meta:
        model = LeaveRequest
        fields = '__all__'


class LeaveRequestCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating leave requests
    """
    class Meta:
        model = LeaveRequest
        fields = ['employee', 'leave_type', 'start_date', 'end_date', 'total_days', 'reason']
    
    def validate(self, data):
        """Validate date range"""
        if data['end_date'] < data['start_date']:
            raise serializers.ValidationError("End date must be after start date")
        return data


class LeaveRequestApprovalSerializer(serializers.ModelSerializer):
    """
    Serializer for approving/rejecting leave requests
    """
    class Meta:
        model = LeaveRequest
        fields = ['status', 'approved_by', 'rejection_reason']


# ==================== REPORT SERIALIZERS ====================

class ReportSerializer(serializers.ModelSerializer):
    """
    Full report serializer
    """
    generated_by_name = serializers.CharField(source='generated_by.name', read_only=True)
    
    class Meta:
        model = Report
        fields = '__all__'


class ReportCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating reports
    """
    class Meta:
        model = Report
        fields = ['report_title', 'report_type', 'generated_by', 'report_data', 
                  'start_date', 'end_date', 'file']


# ==================== NOTIFICATION SERIALIZERS ====================

class NotificationSerializer(serializers.ModelSerializer):
    """
    Full notification serializer
    """
    sender_name = serializers.CharField(source='sender.name', read_only=True)
    recipient_name = serializers.CharField(source='recipient.name', read_only=True)
    
    class Meta:
        model = Notification
        fields = '__all__'


class NotificationCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating notifications
    """
    class Meta:
        model = Notification
        fields = ['recipient', 'sender', 'notification_type', 'title', 'message']


class NotificationListSerializer(serializers.ModelSerializer):
    """
    Lightweight notification list
    """
    sender_name = serializers.CharField(source='sender.name', read_only=True)
    
    class Meta:
        model = Notification
        fields = ['id', 'notification_type', 'title', 'message', 'is_read', 'created_at', 'sender_name']


# ==================== SECURITY LOG SERIALIZERS ====================

class SecurityLogSerializer(serializers.ModelSerializer):
    """
    Full security log serializer
    """
    employee_name = serializers.CharField(source='employee.name', read_only=True)
    
    class Meta:
        model = SecurityLog
        fields = '__all__'


class SecurityLogCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating security logs
    """
    class Meta:
        model = SecurityLog
        fields = ['employee', 'action_type', 'description', 'ip_address', 
                  'user_agent', 'is_suspicious', 'severity']


# ==================== JOB OPENING SERIALIZERS ====================

class JobOpeningSerializer(serializers.ModelSerializer):
    """
    Full job opening serializer
    """
    posted_by_name = serializers.CharField(source='posted_by.name', read_only=True)
    application_count = serializers.SerializerMethodField()
    
    class Meta:
        model = JobOpening
        fields = '__all__'
    
    def get_application_count(self, obj):
        """Count total applications"""
        return obj.applications.count()


class JobOpeningListSerializer(serializers.ModelSerializer):
    """
    Lightweight job opening list
    """
    class Meta:
        model = JobOpening
        fields = ['id', 'job_title', 'job_code', 'department', 'location', 
                  'employment_type', 'experience_required', 'status', 'posted_date']


class JobOpeningCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating job openings
    """
    class Meta:
        model = JobOpening
        fields = ['job_title', 'job_code', 'department', 'location', 'employment_type',
                  'description', 'requirements', 'responsibilities', 'experience_required',
                  'salary_range', 'posted_by', 'closing_date']
    
    def validate_job_code(self, value):
        """Ensure job code is unique"""
        if JobOpening.objects.filter(job_code=value).exists():
            raise serializers.ValidationError("Job code already exists")
        return value


# ==================== JOB APPLICATION SERIALIZERS ====================

class JobApplicationSerializer(serializers.ModelSerializer):
    """
    Full job application serializer
    """
    job_title = serializers.CharField(source='job_opening.job_title', read_only=True)
    
    class Meta:
        model = JobApplication
        fields = '__all__'


class JobApplicationCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for submitting job applications
    """
    class Meta:
        model = JobApplication
        fields = ['job_opening', 'applicant', 'applicant_name', 'applicant_email', 
                  'applicant_phone', 'resume', 'cover_letter']
    
    def validate_applicant_email(self, value):
        """Validate email format"""
        if '@' not in value:
            raise serializers.ValidationError("Invalid email format")
        return value


class JobApplicationStatusSerializer(serializers.ModelSerializer):
    """
    Serializer for updating application status
    """
    class Meta:
        model = JobApplication
        fields = ['status', 'notes']
