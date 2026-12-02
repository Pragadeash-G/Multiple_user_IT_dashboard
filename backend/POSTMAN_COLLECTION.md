# 📮 POSTMAN COLLECTION GUIDE
## Testing All API Endpoints

---

## 🚀 QUICK START

### Step 1: Import Collection to Postman

Create a new collection in Postman called "Employee Management System" and add these requests:

### Step 2: Set Environment Variables

Create environment variables:
- `base_url`: `http://127.0.0.1:8000/api`
- `employee_id`: (will be set after registration)
- `admin_email`: `admin@admin.com`
- `user_email`: `user@user.com`

---

## 📋 TEST SEQUENCE

### 1. AUTHENTICATION TESTS

#### Test 1.1: Register Admin User
```
POST {{base_url}}/register/
Content-Type: application/json

{
    "name": "Admin User",
    "email": "admin@admin.com",
    "password": "admin123"
}

Expected: 200 OK
{
    "success": true,
    "message": "User Registered Successfully"
}
```

#### Test 1.2: Register Regular User
```
POST {{base_url}}/register/
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@user.com",
    "password": "user123"
}
```

#### Test 1.3: Register Management User
```
POST {{base_url}}/register/
Content-Type: application/json

{
    "name": "Manager Smith",
    "email": "manager@management.com",
    "password": "manager123"
}
```

#### Test 1.4: Login Admin
```
POST {{base_url}}/login/
Content-Type: application/json

{
    "email": "admin@admin.com",
    "password": "admin123"
}

Expected: 200 OK
{
    "success": true,
    "role": "admin",
    "name": "Admin User"
}
```

#### Test 1.5: Login with Invalid Credentials
```
POST {{base_url}}/login/
Content-Type: application/json

{
    "email": "admin@admin.com",
    "password": "wrongpassword"
}

Expected: 200 OK
{
    "success": false,
    "message": "Invalid Credentials"
}
```

---

### 2. EMPLOYEE MANAGEMENT TESTS

#### Test 2.1: Get All Employees
```
GET {{base_url}}/employees/

Expected: 200 OK
{
    "success": true,
    "count": 3,
    "employees": [...]
}
```

#### Test 2.2: Get Employees by Department
```
GET {{base_url}}/employees/?department=IT

Expected: Filtered list
```

#### Test 2.3: Search Employees
```
GET {{base_url}}/employees/search/?q=john

Expected: Search results
```

#### Test 2.4: Create Employee
```
POST {{base_url}}/employees/create/
Content-Type: application/json

{
    "name": "Jane Smith",
    "email": "jane@user.com",
    "password": "jane123",
    "role": "user",
    "full_name": "Jane Elizabeth Smith",
    "phone": "1234567890",
    "dob": "1995-05-20",
    "gender": "female",
    "department": "HR",
    "designation": "HR Manager",
    "joining_date": "2021-03-15",
    "employment_type": "full_time",
    "experience": 3,
    "skills": "Recruitment, Employee Relations"
}

Expected: 201 Created
Save employee ID to environment variable
```

#### Test 2.5: Get Employee Detail
```
GET {{base_url}}/employees/{{employee_id}}/

Expected: Full employee details
```

#### Test 2.6: Update Employee
```
PUT {{base_url}}/employees/{{employee_id}}/update/
Content-Type: application/json

{
    "designation": "Senior HR Manager",
    "experience": 4
}

Expected: 200 OK
```

#### Test 2.7: Promote Employee
```
POST {{base_url}}/employees/{{employee_id}}/promote/
Content-Type: application/json

{
    "role": "admin",
    "designation": "Team Lead"
}

Expected: 200 OK
```

#### Test 2.8: Get Employee Statistics
```
GET {{base_url}}/employees/statistics/

Expected: Statistics object
```

#### Test 2.9: Delete Employee
```
DELETE {{base_url}}/employees/{{employee_id}}/delete/

Expected: 200 OK
```

---

### 3. TEAM MANAGEMENT TESTS

#### Test 3.1: Create Team
```
POST {{base_url}}/teams/create/
Content-Type: application/json

{
    "team_name": "Backend Development Team",
    "team_lead": 1,
    "description": "Backend development team",
    "department": "IT"
}

Expected: 201 Created
Save team_id
```

#### Test 3.2: Get All Teams
```
GET {{base_url}}/teams/

Expected: List of teams
```

#### Test 3.3: Add Team Member
```
POST {{base_url}}/teams/{{team_id}}/add-member/
Content-Type: application/json

{
    "employee_id": 2
}

Expected: 200 OK
```

#### Test 3.4: Get Team Performance
```
GET {{base_url}}/teams/{{team_id}}/performance/

Expected: Performance metrics
```

#### Test 3.5: Remove Team Member
```
DELETE {{base_url}}/teams/{{team_id}}/remove-member/2/

Expected: 200 OK
```

---

### 4. PROJECT & TASK TESTS

#### Test 4.1: Create Project
```
POST {{base_url}}/projects/create/
Content-Type: application/json

{
    "project_name": "Employee Management System",
    "description": "Full-stack EMS application",
    "status": "in_progress",
    "priority": "high",
    "start_date": "2026-01-01",
    "deadline": "2026-12-31",
    "project_manager": 1,
    "team": 1,
    "budget": 50000.00
}

Expected: 201 Created
Save project_id
```

#### Test 4.2: Get All Projects
```
GET {{base_url}}/projects/

Expected: List of projects
```

#### Test 4.3: Get Project Detail
```
GET {{base_url}}/projects/{{project_id}}/

Expected: Project details with tasks
```

#### Test 4.4: Update Project
```
PUT {{base_url}}/projects/{{project_id}}/update/
Content-Type: application/json

{
    "status": "in_progress",
    "completion_percentage": 25
}

Expected: 200 OK
```

#### Test 4.5: Create Task
```
POST {{base_url}}/tasks/create/
Content-Type: application/json

{
    "task_title": "Design Database Schema",
    "task_description": "Create ER diagram and database schema",
    "project": 1,
    "assigned_to": 2,
    "assigned_by": 1,
    "status": "pending",
    "priority": "high",
    "start_date": "2026-06-01",
    "due_date": "2026-06-15",
    "estimated_hours": 40
}

Expected: 201 Created
Save task_id
```

#### Test 4.6: Get All Tasks
```
GET {{base_url}}/tasks/

Expected: List of tasks
```

#### Test 4.7: Get Tasks by Status
```
GET {{base_url}}/tasks/?status=pending

Expected: Filtered tasks
```

#### Test 4.8: Update Task
```
PUT {{base_url}}/tasks/{{task_id}}/update/
Content-Type: application/json

{
    "status": "in_progress",
    "progress_percentage": 50
}

Expected: 200 OK
```

#### Test 4.9: Get Task Statistics
```
GET {{base_url}}/tasks/statistics/?employee_id=2

Expected: Task statistics
```

---

### 5. ATTENDANCE TESTS

#### Test 5.1: Check-In
```
POST {{base_url}}/attendance/checkin/
Content-Type: application/json

{
    "employee_id": 2
}

Expected: 200 OK
{
    "success": true,
    "message": "Check-in successful",
    "attendance": {...}
}
```

#### Test 5.2: Check-Out
```
POST {{base_url}}/attendance/checkout/
Content-Type: application/json

{
    "employee_id": 2
}

Expected: 200 OK
{
    "success": true,
    "message": "Check-out successful",
    "attendance": {...}
}
```

#### Test 5.3: Get Attendance Records
```
GET {{base_url}}/attendance/?employee_id=2

Expected: Attendance history
```

#### Test 5.4: Get Attendance Statistics
```
GET {{base_url}}/attendance/statistics/?start_date=2026-05-01&end_date=2026-05-31

Expected: Statistics
```

#### Test 5.5: Get Attendance Report
```
GET {{base_url}}/attendance/report/?employee_id=2&month=5&year=2026

Expected: Monthly report
```

---

### 6. LEAVE MANAGEMENT TESTS

#### Test 6.1: Create Leave Request
```
POST {{base_url}}/leave-requests/create/
Content-Type: application/json

{
    "employee": 2,
    "leave_type": "sick",
    "start_date": "2026-06-10",
    "end_date": "2026-06-12",
    "total_days": 3,
    "reason": "Medical appointment"
}

Expected: 201 Created
Save leave_id
```

#### Test 6.2: Get Leave Requests
```
GET {{base_url}}/leave-requests/?employee_id=2

Expected: List of leave requests
```

#### Test 6.3: Approve Leave Request
```
POST {{base_url}}/leave-requests/{{leave_id}}/approve/
Content-Type: application/json

{
    "approved_by": 1
}

Expected: 200 OK
```

#### Test 6.4: Reject Leave Request
```
POST {{base_url}}/leave-requests/{{leave_id}}/reject/
Content-Type: application/json

{
    "approved_by": 1,
    "rejection_reason": "Insufficient leave balance"
}

Expected: 200 OK
```

---

### 7. NOTIFICATION TESTS

#### Test 7.1: Get Notifications
```
GET {{base_url}}/notifications/?employee_id=2

Expected: List of notifications
```

#### Test 7.2: Create Notification
```
POST {{base_url}}/notifications/create/
Content-Type: application/json

{
    "recipient": 2,
    "sender": 1,
    "notification_type": "announcement",
    "title": "Team Meeting",
    "message": "Team meeting scheduled for tomorrow at 10 AM"
}

Expected: 201 Created
```

#### Test 7.3: Mark Notification as Read
```
POST {{base_url}}/notifications/{{notification_id}}/mark-read/

Expected: 200 OK
```

#### Test 7.4: Broadcast Notification
```
POST {{base_url}}/notifications/broadcast/
Content-Type: application/json

{
    "title": "Company Holiday",
    "message": "Office closed on June 1st",
    "notification_type": "announcement",
    "sender_id": 1,
    "role": "user"
}

Expected: 200 OK
```

---

### 8. REPORT TESTS

#### Test 8.1: Generate Employee Report
```
POST {{base_url}}/reports/generate/
Content-Type: application/json

{
    "report_title": "Employee Statistics Report",
    "report_type": "employee",
    "generated_by": 1
}

Expected: 201 Created
Save report_id
```

#### Test 8.2: Generate Attendance Report
```
POST {{base_url}}/reports/generate/
Content-Type: application/json

{
    "report_title": "Monthly Attendance Report",
    "report_type": "attendance",
    "generated_by": 1,
    "start_date": "2026-05-01",
    "end_date": "2026-05-31"
}

Expected: 201 Created
```

#### Test 8.3: Get All Reports
```
GET {{base_url}}/reports/

Expected: List of reports
```

#### Test 8.4: Download Report
```
GET {{base_url}}/reports/{{report_id}}/download/

Expected: Report data
```

---

### 9. JOB MANAGEMENT TESTS

#### Test 9.1: Create Job Opening
```
POST {{base_url}}/job-openings/create/
Content-Type: application/json

{
    "job_title": "Senior Python Developer",
    "department": "IT",
    "location": "New York",
    "employment_type": "full_time",
    "description": "We are looking for an experienced Python developer",
    "requirements": "5+ years Python experience, Django, REST APIs",
    "responsibilities": "Develop backend systems, mentor junior developers",
    "experience_required": 5,
    "salary_range": "$80,000 - $120,000",
    "posted_by": 1,
    "closing_date": "2026-07-31"
}

Expected: 201 Created
Save job_id
```

#### Test 9.2: Get Job Openings
```
GET {{base_url}}/job-openings/

Expected: List of job openings
```

#### Test 9.3: Get Job Opening Detail
```
GET {{base_url}}/job-openings/{{job_id}}/

Expected: Job details
```

#### Test 9.4: Submit Job Application (with file)
```
POST {{base_url}}/job-applications/submit/
Content-Type: multipart/form-data

job_opening: 1
applicant_name: Michael Johnson
applicant_email: michael@email.com
applicant_phone: 5551234567
resume: [Select PDF file]
cover_letter: I am interested in this position...

Expected: 201 Created
Save application_id
```

#### Test 9.5: Get Job Applications
```
GET {{base_url}}/job-applications/?job_opening=1

Expected: List of applications
```

#### Test 9.6: Update Application Status
```
PUT {{base_url}}/job-applications/{{application_id}}/update-status/
Content-Type: application/json

{
    "status": "shortlisted",
    "notes": "Good candidate, schedule interview"
}

Expected: 200 OK
```

---

### 10. PROFILE TESTS

#### Test 10.1: View Profile
```
GET {{base_url}}/profile/2/

Expected: Profile details
```

#### Test 10.2: Update Profile
```
PUT {{base_url}}/profile/2/update/
Content-Type: application/json

{
    "phone": "9998887777",
    "address": "456 New Street",
    "skills": "Python, Django, React, AWS"
}

Expected: 200 OK
```

#### Test 10.3: Change Password
```
POST {{base_url}}/profile/2/change-password/
Content-Type: application/json

{
    "old_password": "user123",
    "new_password": "newpass456"
}

Expected: 200 OK
```

#### Test 10.4: Upload Profile Image
```
POST {{base_url}}/profile/2/upload-image/
Content-Type: multipart/form-data

profile_image: [Select image file]

Expected: 200 OK
```

#### Test 10.5: Upload Resume
```
POST {{base_url}}/profile/2/upload-resume/
Content-Type: multipart/form-data

resume: [Select PDF file]

Expected: 200 OK
```

---

### 11. DASHBOARD TESTS

#### Test 11.1: Admin Dashboard
```
GET {{base_url}}/dashboard/admin/

Expected: Admin dashboard data
```

#### Test 11.2: Management Dashboard
```
GET {{base_url}}/dashboard/management/

Expected: Management dashboard data
```

#### Test 11.3: User Dashboard
```
GET {{base_url}}/dashboard/user/2/

Expected: User dashboard data
```

#### Test 11.4: Productivity Analytics
```
GET {{base_url}}/analytics/productivity/?employee_id=2

Expected: Productivity metrics
```

#### Test 11.5: Company Analytics
```
GET {{base_url}}/analytics/company/

Expected: Company-wide analytics
```

---

### 12. SECURITY TESTS

#### Test 12.1: Get Security Logs
```
GET {{base_url}}/security/logs/?employee_id=2

Expected: Security logs
```

#### Test 12.2: Create Security Log
```
POST {{base_url}}/security/logs/create/
Content-Type: application/json

{
    "employee": 2,
    "action_type": "login",
    "description": "User logged in successfully",
    "ip_address": "192.168.1.1",
    "is_suspicious": false,
    "severity": "low"
}

Expected: 201 Created
```

#### Test 12.3: Get Security Alerts
```
GET {{base_url}}/security/alerts/

Expected: Suspicious activities
```

#### Test 12.4: Activity Monitoring
```
GET {{base_url}}/security/activity-monitoring/?limit=50

Expected: Recent activities
```

---

## 🎯 TESTING CHECKLIST

- [ ] All authentication endpoints working
- [ ] Employee CRUD operations successful
- [ ] Team management functional
- [ ] Project and task creation working
- [ ] Attendance check-in/check-out functional
- [ ] Leave request flow complete
- [ ] Notifications sending correctly
- [ ] Reports generating successfully
- [ ] Job applications with file upload working
- [ ] Profile updates and file uploads working
- [ ] All dashboards returning data
- [ ] Security logging functional

---

## 📝 NOTES

1. Replace `{{variable}}` with actual values or use Postman environment variables
2. For file uploads, use `multipart/form-data` content type
3. Save IDs from responses to use in subsequent requests
4. Test error cases (invalid data, missing fields, etc.)
5. Verify database changes in MySQL Workbench

---

**Postman Testing Complete!** 🎉
