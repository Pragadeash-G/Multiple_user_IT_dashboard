from django.urls import path
from .views import *

urlpatterns = [
    # ==================== EXISTING LOGIN SYSTEM (DO NOT MODIFY) ====================
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    
    # ==================== EMPLOYEE MANAGEMENT ====================
    path('employees/', employee_list, name='employee-list'),
    path('employees/<int:employee_id>/', employee_detail, name='employee-detail'),
    path('employees/create/', employee_create, name='employee-create'),
    path('employees/<int:employee_id>/update/', employee_update, name='employee-update'),
    path('employees/<int:employee_id>/delete/', employee_delete, name='employee-delete'),
    path('employees/<int:employee_id>/promote/', employee_promote, name='employee-promote'),
    path('employees/search/', employee_search, name='employee-search'),
    path('employees/statistics/', employee_statistics, name='employee-statistics'),
    
    # ==================== TEAM MANAGEMENT ====================
    path('teams/', team_list, name='team-list'),
    path('teams/create/', team_create, name='team-create'),
    path('teams/<int:team_id>/add-member/', team_add_member, name='team-add-member'),
    path('teams/<int:team_id>/remove-member/<int:employee_id>/', team_remove_member, name='team-remove-member'),
    path('teams/<int:team_id>/performance/', team_performance, name='team-performance'),
    
    # ==================== PROJECT MANAGEMENT ====================
    path('projects/', project_list, name='project-list'),
    path('projects/<int:project_id>/', project_detail, name='project-detail'),
    path('projects/create/', project_create, name='project-create'),
    path('projects/<int:project_id>/update/', project_update, name='project-update'),
    
    # ==================== TASK MANAGEMENT ====================
    path('tasks/', task_list, name='task-list'),
    path('tasks/<int:task_id>/', task_detail, name='task-detail'),
    path('tasks/create/', task_create, name='task-create'),
    path('tasks/<int:task_id>/update/', task_update, name='task-update'),
    path('tasks/statistics/', task_statistics, name='task-statistics'),
    
    # ==================== ATTENDANCE MANAGEMENT ====================
    path('attendance/checkin/', attendance_checkin, name='attendance-checkin'),
    path('attendance/checkout/', attendance_checkout, name='attendance-checkout'),
    path('attendance/', attendance_list, name='attendance-list'),
    path('attendance/statistics/', attendance_statistics, name='attendance-statistics'),
    path('attendance/report/', attendance_report, name='attendance-report'),
    
    # ==================== LEAVE MANAGEMENT ====================
    path('leave-requests/', leave_request_list, name='leave-request-list'),
    path('leave-requests/create/', leave_request_create, name='leave-request-create'),
    path('leave-requests/<int:leave_id>/approve/', leave_request_approve, name='leave-request-approve'),
    path('leave-requests/<int:leave_id>/reject/', leave_request_reject, name='leave-request-reject'),
    
    # ==================== NOTIFICATIONS ====================
    path('notifications/', notification_list, name='notification-list'),
    path('notifications/create/', notification_create, name='notification-create'),
    path('notifications/<int:notification_id>/mark-read/', notification_mark_read, name='notification-mark-read'),
    path('notifications/broadcast/', notification_broadcast, name='notification-broadcast'),
    
    # ==================== REPORTS ====================
    path('reports/', report_list, name='report-list'),
    path('reports/generate/', report_generate, name='report-generate'),
    path('reports/<int:report_id>/download/', report_download, name='report-download'),
    
    # ==================== JOB OPENINGS & APPLICATIONS ====================
    path('job-openings/', job_opening_list, name='job-opening-list'),
    path('job-openings/<int:job_id>/', job_opening_detail, name='job-opening-detail'),
    path('job-openings/create/', job_opening_create, name='job-opening-create'),
    path('job-applications/', job_application_list, name='job-application-list'),
    path('job-applications/submit/', job_application_submit, name='job-application-submit'),
    path('job-applications/<int:application_id>/update-status/', job_application_update_status, name='job-application-update-status'),
    
    # ==================== PROFILE MANAGEMENT ====================
    path('profile/<int:employee_id>/', profile_view, name='profile-view'),
    path('profile/<int:employee_id>/update/', profile_update, name='profile-update'),
    path('profile/<int:employee_id>/change-password/', profile_change_password, name='profile-change-password'),
    path('profile/<int:employee_id>/upload-image/', profile_upload_image, name='profile-upload-image'),
    path('profile/<int:employee_id>/upload-resume/', profile_upload_resume, name='profile-upload-resume'),
    
    # ==================== DASHBOARDS ====================
    path('dashboard/admin/', admin_dashboard, name='admin-dashboard'),
    path('dashboard/management/', management_dashboard, name='management-dashboard'),
    path('dashboard/user/<int:employee_id>/', user_dashboard, name='user-dashboard'),
    path('analytics/productivity/', productivity_analytics, name='productivity-analytics'),
    path('analytics/company/', company_analytics, name='company-analytics'),
    
    # ==================== SECURITY & MONITORING ====================
    path('security/logs/', security_logs, name='security-logs'),
    path('security/logs/create/', security_log_create, name='security-log-create'),
    path('security/alerts/', security_alerts, name='security-alerts'),
    path('security/activity-monitoring/', activity_monitoring, name='activity-monitoring'),
]