# 📚 COMPLETE API DOCUMENTATION
## Enterprise Employee Management System

**Base URL**: `http://127.0.0.1:8000/api/`

---

## 📑 TABLE OF CONTENTS
1. [Authentication](#authentication)
2. [Employee Management](#employee-management)
3. [Team Management](#team-management)
4. [Project & Task Management](#project--task-management)
5. [Attendance Management](#attendance-management)
6. [Leave Management](#leave-management)
7. [Notifications](#notifications)
8. [Reports](#reports)
9. [Job Openings & Applications](#job-openings--applications)
10. [Profile Management](#profile-management)
11. [Dashboards](#dashboards)
12. [Security & Monitoring](#security--monitoring)

---

## 1. AUTHENTICATION

### Register User
**POST** `/api/register/`

**Request**:
```json
{
    "name": "John Doe",
    "email": "john@admin.com",
    "password": "password123"
}
```

**Response**:
```json
{
    "success": true,
    "message": "User Registered Successfully"
}
```

**Email Domains**:
- `@management.com` → Management role
- `@admin.com` → Admin role
- `@user.com` → User role

---

### Login
**POST** `/api/login/`

**Request**:
```json
{
    "email": "john@admin.com",
    "password": "password123"
}
```

**Response**:
```json
{
    "success": true,
    "role": "admin",
    "name": "John Doe"
}
```

---

## 2. EMPLOYEE MANAGEMENT

### Get All Employees
**GET** `/api/employees/`

**Query Parameters**:
- `department` (optional): Filter by department
- `role` (optional): Filter by role
- `search` (optional): Search by name, email, or employee_id

**Response**:
```json
{
    "success": true,
    "count": 10,
    "employees": [
        {
            "id": 1,
            "employee_id": "IT-2026-0001",
            "name": "John Doe",
            "email": "john@admin.com",
            "role": "admin",
            "department": "IT",
            "designation": "Senior Developer",
            "phone": "1234567890",
            "is_active": true
        }
    ]
}
```

---

### Get Employee Detail
**GET** `/api/employees/{employee_id}/`

**Response**:
```json
{
    "success": true,
    "employee": {
        "id": 1,
        "employee_id": "IT-2026-0001",
        "name": "John Doe",
        "full_name": "John Michael Doe",
        "email": "john@admin.com",
        "role": "admin",
        "department": "IT",
        "designation": "Senior Developer",
        "phone": "1234567890",
        "dob": "1990-01-15",
        "gender": "male",
        "address": "123 Main St",
        "joining_date": "2020-01-01",
        "employment_type": "full_time",
        "experience": 5,
        "skills": "Python, Django, React",
        "team_name": "Backend Team",
        "assigned_project": "EMS Project",
        "profile_image": "/media/profiles/john.jpg",
        "resume": "/media/resumes/john_resume.pdf"
    }
}
```

---

### Create Employee
**POST** `/api/employees/create/`

**Request**:
```json
{
    "name": "Jane Smith",
    "email": "jane@user.com",
    "password": "password123",
    "role": "user",
    "full_name": "Jane Elizabeth Smith",
    "phone": "9876543210",
    "dob": "1995-05-20",
    "gender": "female",
    "department": "HR",
    "designation": "HR Manager",
    "joining_date": "2021-03-15",
    "employment_type": "full_time",
    "experience": 3,
    "skills": "Recruitment, Employee Relations"
}
```

**Response**:
```json
{
    "success": true,
    "message": "Employee created successfully",
    "employee": { ... }
}
```

---

### Update Employee
**PUT/PATCH** `/api/employees/{employee_id}/update/`

**Request**:
```json
{
    "designation": "Senior HR Manager",
    "department": "Human Resources",
    "experience": 4
}
```

---

### Delete Employee
**DELETE** `/api/employees/{employee_id}/delete/`

**Response**:
```json
{
    "success": true,
    "message": "Employee deleted successfully"
}
```

---

### Promote Employee
**POST** `/api/employees/{employee_id}/promote/`

**Request**:
```json
{
    "role": "admin",
    "designation": "Team Lead"
}
```

---

### Search Employees
**GET** `/api/employees/search/?q=john`

**Response**:
```json
{
    "success": true,
    "count": 2,
    "employees": [...]
}
```

---

### Employee Statistics
**GET** `/api/employees/statistics/`

**Response**:
```json
{
    "success": true,
    "statistics": {
        "total_employees": 50,
        "management_count": 5,
        "admin_count": 10,
        "user_count": 35,
        "by_department": [
            {"department": "IT", "count": 20},
            {"department": "HR", "count": 10}
        ]
    }
}
```

---

## 3. TEAM MANAGEMENT

### Get All Teams
**GET** `/api/teams/`

**Response**:
```json
{
    "success": true,
    "count": 5,
    "teams": [
        {
            "id": 1,
            "team_name": "Backend Team",
            "team_lead_name": "John Doe",
            "department": "IT",
            "member_count": 8,
            "members": [...]
        }
    ]
}
```

---

### Create Team
**POST** `/api/teams/create/`

**Request**:
```json
{
    "team_name": "Frontend Team",
    "team_lead": 1,
    "description": "Frontend development team",
    "department": "IT"
}
```

---

### Add Team Member
**POST** `/api/teams/{team_id}/add-member/`

**Request**:
```json
{
    "employee_id": 5
}
```

---

### Remove Team Member
**DELETE** `/api/teams/{team_id}/remove-member/{employee_id}/`

---

### Team Performance
**GET** `/api/teams/{team_id}/performance/`

**Response**:
```json
{
    "success": true,
    "team_name": "Backend Team",
    "performance": {
        "team_size": 8,
        "total_tasks": 45,
        "completed_tasks": 38,
        "task_completion_rate": 84.44,
        "attendance_rate": 92.5
    }
}
```

---

## 4. PROJECT & TASK MANAGEMENT

### Get All Projects
**GET** `/api/projects/`

**Query Parameters**:
- `status`: planning, in_progress, completed, on_hold, cancelled
- `priority`: low, medium, high, critical

**Response**:
```json
{
    "success": true,
    "count": 10,
    "projects": [
        {
            "id": 1,
            "project_name": "EMS System",
            "project_code": "PROJ-0001",
            "status": "in_progress",
            "priority": "high",
            "start_date": "2026-01-01",
            "deadline": "2026-12-31",
            "completion_percentage": 65,
            "project_manager_name": "John Doe"
        }
    ]
}
```

---

### Get Project Detail
**GET** `/api/projects/{project_id}/`

**Response**:
```json
{
    "success": true,
    "project": { ... },
    "tasks": [...]
}
```

---

### Create Project
**POST** `/api/projects/create/`

**Request**:
```json
{
    "project_name": "Mobile App Development",
    "description": "iOS and Android app",
    "status": "planning",
    "priority": "high",
    "start_date": "2026-06-01",
    "deadline": "2026-12-31",
    "project_manager": 1,
    "team": 1,
    "budget": 50000.00
}
```

---

### Update Project
**PUT/PATCH** `/api/projects/{project_id}/update/`

**Request**:
```json
{
    "status": "in_progress",
    "completion_percentage": 25
}
```

---

### Get All Tasks
**GET** `/api/tasks/`

**Query Parameters**:
- `status`: pending, in_progress, review, completed, cancelled
- `priority`: low, medium, high, urgent
- `assigned_to`: employee_id
- `project`: project_id

**Response**:
```json
{
    "success": true,
    "count": 25,
    "tasks": [
        {
            "id": 1,
            "task_title": "Design Database Schema",
            "project_name": "EMS System",
            "assigned_to_name": "Jane Smith",
            "status": "in_progress",
            "priority": "high",
            "due_date": "2026-06-15",
            "progress_percentage": 50
        }
    ]
}
```

---

### Create Task
**POST** `/api/tasks/create/`

**Request**:
```json
{
    "task_title": "Implement User Authentication",
    "task_description": "JWT-based authentication",
    "project": 1,
    "assigned_to": 5,
    "assigned_by": 1,
    "status": "pending",
    "priority": "high",
    "start_date": "2026-06-01",
    "due_date": "2026-06-15",
    "estimated_hours": 40
}
```

---

### Update Task
**PUT/PATCH** `/api/tasks/{task_id}/update/`

**Request**:
```json
{
    "status": "completed",
    "progress_percentage": 100,
    "actual_hours": 38
}
```

---

### Task Statistics
**GET** `/api/tasks/statistics/?employee_id=5`

**Response**:
```json
{
    "success": true,
    "statistics": {
        "total_tasks": 15,
        "pending_tasks": 3,
        "in_progress_tasks": 5,
        "completed_tasks": 7,
        "overdue_tasks": 1
    }
}
```

---

## 5. ATTENDANCE MANAGEMENT

### Check-In
**POST** `/api/attendance/checkin/`

**Request**:
```json
{
    "employee_id": 5
}
```

**Response**:
```json
{
    "success": true,
    "message": "Check-in successful",
    "attendance": {
        "id": 1,
        "employee_name": "Jane Smith",
        "date": "2026-05-21",
        "check_in_time": "09:00:00",
        "status": "present"
    }
}
```

---

### Check-Out
**POST** `/api/attendance/checkout/`

**Request**:
```json
{
    "employee_id": 5
}
```

**Response**:
```json
{
    "success": true,
    "message": "Check-out successful",
    "attendance": {
        "check_out_time": "18:00:00",
        "working_hours": 9.0
    }
}
```

---

### Get Attendance Records
**GET** `/api/attendance/`

**Query Parameters**:
- `employee_id`: Filter by employee
- `start_date`: YYYY-MM-DD
- `end_date`: YYYY-MM-DD
- `status`: present, absent, half_day, on_leave, work_from_home

---

### Attendance Statistics
**GET** `/api/attendance/statistics/?start_date=2026-05-01&end_date=2026-05-31`

**Response**:
```json
{
    "success": true,
    "statistics": {
        "total_records": 500,
        "present_count": 450,
        "absent_count": 30,
        "attendance_percentage": 90.0,
        "average_working_hours": 8.5
    }
}
```

---

### Attendance Report
**GET** `/api/attendance/report/?employee_id=5&month=5&year=2026`

**Response**:
```json
{
    "success": true,
    "employee": "Jane Smith",
    "month": 5,
    "year": 2026,
    "total_days": 22,
    "present_days": 20,
    "absent_days": 2,
    "attendance_percentage": 90.91,
    "records": [...]
}
```

---

## 6. LEAVE MANAGEMENT

### Get Leave Requests
**GET** `/api/leave-requests/`

**Query Parameters**:
- `employee_id`: Filter by employee
- `status`: pending, approved, rejected, cancelled

---

### Create Leave Request
**POST** `/api/leave-requests/create/`

**Request**:
```json
{
    "employee": 5,
    "leave_type": "sick",
    "start_date": "2026-06-10",
    "end_date": "2026-06-12",
    "total_days": 3,
    "reason": "Medical appointment"
}
```

---

### Approve Leave Request
**POST** `/api/leave-requests/{leave_id}/approve/`

**Request**:
```json
{
    "approved_by": 1
}
```

---

### Reject Leave Request
**POST** `/api/leave-requests/{leave_id}/reject/`

**Request**:
```json
{
    "approved_by": 1,
    "rejection_reason": "Insufficient leave balance"
}
```

---

## 7. NOTIFICATIONS

### Get Notifications
**GET** `/api/notifications/?employee_id=5`

**Query Parameters**:
- `employee_id` (required)
- `is_read`: true/false

**Response**:
```json
{
    "success": true,
    "count": 10,
    "unread_count": 3,
    "notifications": [
        {
            "id": 1,
            "notification_type": "task_assigned",
            "title": "New Task Assigned",
            "message": "You have been assigned: Design Database",
            "is_read": false,
            "created_at": "2026-05-21 10:30:00",
            "sender_name": "John Doe"
        }
    ]
}
```

---

### Create Notification
**POST** `/api/notifications/create/`

**Request**:
```json
{
    "recipient": 5,
    "sender": 1,
    "notification_type": "announcement",
    "title": "Team Meeting",
    "message": "Team meeting scheduled for tomorrow at 10 AM"
}
```

---

### Mark as Read
**POST** `/api/notifications/{notification_id}/mark-read/`

---

### Broadcast Notification
**POST** `/api/notifications/broadcast/`

**Request**:
```json
{
    "title": "Company Holiday",
    "message": "Office closed on June 1st",
    "notification_type": "announcement",
    "sender_id": 1,
    "role": "user"
}
```

---

## 8. REPORTS

### Get All Reports
**GET** `/api/reports/`

**Query Parameters**:
- `report_type`: employee, attendance, productivity, project, financial, performance
- `generated_by`: employee_id

---

### Generate Report
**POST** `/api/reports/generate/`

**Request**:
```json
{
    "report_title": "Monthly Attendance Report",
    "report_type": "attendance",
    "generated_by": 1,
    "start_date": "2026-05-01",
    "end_date": "2026-05-31"
}
```

---

### Download Report
**GET** `/api/reports/{report_id}/download/`

---

## 9. JOB OPENINGS & APPLICATIONS

### Get Job Openings
**GET** `/api/job-openings/`

**Query Parameters**:
- `status`: open, closed, on_hold
- `department`

---

### Get Job Opening Detail
**GET** `/api/job-openings/{job_id}/`

---

### Create Job Opening
**POST** `/api/job-openings/create/`

**Request**:
```json
{
    "job_title": "Senior Python Developer",
    "department": "IT",
    "location": "New York",
    "employment_type": "full_time",
    "description": "We are looking for...",
    "requirements": "5+ years Python experience",
    "responsibilities": "Develop backend systems",
    "experience_required": 5,
    "salary_range": "$80,000 - $120,000",
    "posted_by": 1,
    "closing_date": "2026-07-31"
}
```

---

### Submit Job Application
**POST** `/api/job-applications/submit/`

**Request** (multipart/form-data):
```
job_opening: 1
applicant_name: "Michael Johnson"
applicant_email: "michael@email.com"
applicant_phone: "5551234567"
resume: [file]
cover_letter: "I am interested in..."
```

---

### Get Job Applications
**GET** `/api/job-applications/`

**Query Parameters**:
- `job_opening`: job_id
- `status`: submitted, under_review, shortlisted, interview_scheduled, selected, rejected
- `applicant`: employee_id

---

### Update Application Status
**PUT/PATCH** `/api/job-applications/{application_id}/update-status/`

**Request**:
```json
{
    "status": "shortlisted",
    "notes": "Good candidate, schedule interview"
}
```

---

## 10. PROFILE MANAGEMENT

### View Profile
**GET** `/api/profile/{employee_id}/`

---

### Update Profile
**PUT/PATCH** `/api/profile/{employee_id}/update/`

**Request**:
```json
{
    "phone": "9998887777",
    "address": "456 New Street",
    "skills": "Python, Django, React, AWS"
}
```

---

### Change Password
**POST** `/api/profile/{employee_id}/change-password/`

**Request**:
```json
{
    "old_password": "oldpass123",
    "new_password": "newpass456"
}
```

---

### Upload Profile Image
**POST** `/api/profile/{employee_id}/upload-image/`

**Request** (multipart/form-data):
```
profile_image: [file]
```

---

### Upload Resume
**POST** `/api/profile/{employee_id}/upload-resume/`

**Request** (multipart/form-data):
```
resume: [file]
```

---

## 11. DASHBOARDS

### Admin Dashboard
**GET** `/api/dashboard/admin/`

**Response**:
```json
{
    "success": true,
    "dashboard": {
        "total_employees": 50,
        "total_projects": 10,
        "active_projects": 7,
        "active_tasks": 45,
        "attendance_today": 48,
        "attendance_percentage": 96.0,
        "pending_leave_requests": 5
    }
}
```

---

### Management Dashboard
**GET** `/api/dashboard/management/`

**Response**:
```json
{
    "success": true,
    "dashboard": {
        "company_overview": {...},
        "project_overview": {...},
        "attendance_overview": {...},
        "security_alerts": 2
    }
}
```

---

### User Dashboard
**GET** `/api/dashboard/user/{employee_id}/`

**Response**:
```json
{
    "success": true,
    "employee": "Jane Smith",
    "dashboard": {
        "assigned_tasks": 5,
        "completed_tasks": 12,
        "pending_tasks": 3,
        "attendance_this_month": 20,
        "productivity_metrics": {...}
    }
}
```

---

### Productivity Analytics
**GET** `/api/analytics/productivity/?employee_id=5`

---

### Company Analytics
**GET** `/api/analytics/company/`

---

## 12. SECURITY & MONITORING

### Get Security Logs
**GET** `/api/security/logs/`

**Query Parameters**:
- `employee_id`
- `action_type`: login, logout, failed_login, password_change, data_access
- `is_suspicious`: true/false
- `start_date`, `end_date`

---

### Create Security Log
**POST** `/api/security/logs/create/`

---

### Get Security Alerts
**GET** `/api/security/alerts/`

---

### Activity Monitoring
**GET** `/api/security/activity-monitoring/?limit=100`

---

## 📝 NOTES

1. All dates use format: `YYYY-MM-DD`
2. All datetimes use format: `YYYY-MM-DD HH:MM:SS`
3. File uploads use `multipart/form-data`
4. All other requests use `application/json`
5. Successful responses have `"success": true`
6. Error responses have `"success": false` with error details

---

**API Documentation Complete!** 🎉
