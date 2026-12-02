# 🏛️ BACKEND ARCHITECTURE DOCUMENTATION
## Enterprise Employee Management System

---

## 📋 TABLE OF CONTENTS
1. [System Overview](#system-overview)
2. [Project Structure](#project-structure)
3. [Database Schema](#database-schema)
4. [Data Flow](#data-flow)
5. [Role-Based Access Control](#role-based-access-control)
6. [Module Breakdown](#module-breakdown)
7. [Security Architecture](#security-architecture)

---

## 1. SYSTEM OVERVIEW

### Technology Stack
- **Backend Framework**: Django 6.0.5
- **API Framework**: Django REST Framework
- **Database**: MySQL 8.0+
- **Authentication**: Email-based role detection
- **File Storage**: Local file system (media/)
- **CORS**: django-cors-headers

### Architecture Pattern
- **MVC Pattern**: Model-View-Controller
- **RESTful API**: JSON-based communication
- **Modular Design**: Separated concerns by module
- **Role-Based Access**: Email domain-based roles

---

## 2. PROJECT STRUCTURE

```
backend/
│
├── api/                          # Main application
│   ├── migrations/               # Database migrations
│   ├── __pycache__/             # Python cache
│   ├── models.py                # Database models (12 models)
│   ├── serializers.py           # DRF serializers (30+ serializers)
│   ├── views.py                 # API endpoints (80+ views)
│   ├── urls.py                  # URL routing (90+ endpoints)
│   ├── permissions.py           # Role-based permissions
│   ├── utils.py                 # Helper functions
│   ├── admin.py                 # Django admin config
│   ├── apps.py                  # App configuration
│   └── tests.py                 # Unit tests
│
├── core/                         # Project settings
│   ├── __pycache__/
│   ├── settings.py              # Django settings
│   ├── urls.py                  # Root URL config
│   ├── wsgi.py                  # WSGI config
│   └── asgi.py                  # ASGI config
│
├── media/                        # User uploads
│   ├── profiles/                # Profile images
│   ├── resumes/                 # Resume files
│   ├── reports/                 # Generated reports
│   └── applications/            # Job applications
│
├── venv/                         # Virtual environment
├── manage.py                     # Django management
├── SETUP_GUIDE.md               # Setup instructions
├── API_DOCUMENTATION.md         # API reference
├── FRONTEND_INTEGRATION.md      # Frontend guide
└── ARCHITECTURE.md              # This file
```

---

## 3. DATABASE SCHEMA

### Entity Relationship Diagram

```
┌─────────────┐
│  Employee   │ (Core entity)
└──────┬──────┘
       │
       ├──────────────────────────────────────┐
       │                                      │
       ▼                                      ▼
┌─────────────┐                      ┌─────────────┐
│    Team     │◄─────────────────────│ TeamMember  │
└──────┬──────┘                      └─────────────┘
       │
       ▼
┌─────────────┐
│   Project   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│    Task     │
└─────────────┘

┌─────────────┐
│ Attendance  │◄──── Employee
└─────────────┘

┌─────────────┐
│LeaveRequest │◄──── Employee
└─────────────┘

┌─────────────┐
│Notification │◄──── Employee (recipient & sender)
└─────────────┘

┌─────────────┐
│   Report    │◄──── Employee (generated_by)
└─────────────┘

┌─────────────┐
│SecurityLog  │◄──── Employee
└─────────────┘

┌─────────────┐
│ JobOpening  │◄──── Employee (posted_by)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│JobApplication│
└─────────────┘
```

### Database Tables

#### 1. **api_employee** (Core table)
- Primary Key: `id`
- Unique: `email`, `employee_id`, `username`
- Fields: 25+ fields including personal, professional, and metadata
- Relationships: Referenced by all other tables

#### 2. **api_team**
- Primary Key: `id`
- Foreign Key: `team_lead_id` → Employee
- Unique: `team_name`

#### 3. **api_teammember**
- Primary Key: `id`
- Foreign Keys: `team_id` → Team, `employee_id` → Employee
- Unique Together: (`team_id`, `employee_id`)

#### 4. **api_project**
- Primary Key: `id`
- Foreign Keys: `project_manager_id` → Employee, `team_id` → Team
- Unique: `project_code`

#### 5. **api_task**
- Primary Key: `id`
- Foreign Keys: `project_id` → Project, `assigned_to_id` → Employee, `assigned_by_id` → Employee

#### 6. **api_attendance**
- Primary Key: `id`
- Foreign Key: `employee_id` → Employee
- Unique Together: (`employee_id`, `date`)

#### 7. **api_leaverequest**
- Primary Key: `id`
- Foreign Keys: `employee_id` → Employee, `approved_by_id` → Employee

#### 8. **api_notification**
- Primary Key: `id`
- Foreign Keys: `recipient_id` → Employee, `sender_id` → Employee

#### 9. **api_report**
- Primary Key: `id`
- Foreign Key: `generated_by_id` → Employee
- JSON Field: `report_data`

#### 10. **api_securitylog**
- Primary Key: `id`
- Foreign Key: `employee_id` → Employee

#### 11. **api_jobopening**
- Primary Key: `id`
- Foreign Key: `posted_by_id` → Employee
- Unique: `job_code`

#### 12. **api_jobapplication**
- Primary Key: `id`
- Foreign Keys: `job_opening_id` → JobOpening, `applicant_id` → Employee

---

## 4. DATA FLOW

### Request Flow

```
Frontend (React)
    │
    │ HTTP Request (JSON)
    ▼
Django CORS Middleware
    │
    ▼
URL Router (urls.py)
    │
    ▼
View Function (views.py)
    │
    ├─► Permission Check (permissions.py)
    │
    ├─► Serializer Validation (serializers.py)
    │
    ├─► Business Logic (utils.py)
    │
    ├─► Database Query (models.py)
    │
    ▼
MySQL Database
    │
    ▼
Response (JSON)
    │
    ▼
Frontend (React)
```

### Example: Employee Creation Flow

```
1. Frontend sends POST /api/employees/create/
   {
       "name": "John Doe",
       "email": "john@admin.com",
       "password": "pass123",
       ...
   }

2. Django receives request → urls.py routes to employee_create view

3. View validates data using EmployeeCreateSerializer

4. Serializer checks:
   - Email format
   - Email domain (@admin.com, @user.com, @management.com)
   - Required fields
   - Unique constraints

5. If valid:
   - Auto-generate employee_id if not provided
   - Create Employee object
   - Save to database

6. Return response:
   {
       "success": true,
       "message": "Employee created successfully",
       "employee": { ... }
   }
```

---

## 5. ROLE-BASED ACCESS CONTROL

### Role Detection

Roles are automatically assigned based on email domain:

```python
Email Domain          →  Role
─────────────────────────────────
@management.com       →  management
@admin.com            →  admin
@user.com             →  user
```

### Permission Hierarchy

```
Management (Highest)
    │
    ├─► Full system access
    ├─► Employee management
    ├─► Admin management
    ├─► Company analytics
    ├─► Security control
    └─► All reports

Admin (Middle)
    │
    ├─► Team management
    ├─► Project management
    ├─► Task assignment
    ├─► Attendance management
    ├─► Leave approval
    └─► Department reports

User (Lowest)
    │
    ├─► View own profile
    ├─► Update own profile
    ├─► Check-in/check-out
    ├─► View assigned tasks
    ├─► Submit leave requests
    └─► View own reports
```

### Permission Classes

Located in `permissions.py`:

1. **IsManagement**: Management-only access
2. **IsAdmin**: Admin-only access
3. **IsUser**: User-only access
4. **IsManagementOrAdmin**: Management or Admin
5. **IsAdminOrUser**: Admin or User
6. **IsAuthenticated**: Any authenticated user
7. **IsOwnerOrManagement**: Owner or Management
8. **IsOwnerOrAdmin**: Owner or Admin/Management

---

## 6. MODULE BREAKDOWN

### Module 1: Employee Management
**Purpose**: Complete employee lifecycle management

**Components**:
- Employee CRUD operations
- Employee search and filtering
- Employee promotion
- Employee statistics
- Department management

**Key Files**:
- Models: `Employee`
- Views: `employee_list`, `employee_create`, `employee_update`, etc.
- Serializers: `EmployeeSerializer`, `EmployeeCreateSerializer`, etc.

---

### Module 2: Team Management
**Purpose**: Team creation and member management

**Components**:
- Team CRUD
- Add/remove members
- Team performance analytics
- Team lead assignment

**Key Files**:
- Models: `Team`, `TeamMember`
- Views: `team_list`, `team_create`, `team_add_member`, etc.
- Serializers: `TeamSerializer`, `TeamMemberSerializer`

---

### Module 3: Project & Task Management
**Purpose**: Project tracking and task assignment

**Components**:
- Project CRUD
- Task CRUD
- Task assignment
- Progress tracking
- Deadline management

**Key Files**:
- Models: `Project`, `Task`
- Views: `project_list`, `task_create`, `task_update`, etc.
- Serializers: `ProjectSerializer`, `TaskSerializer`

---

### Module 4: Attendance Management
**Purpose**: Daily attendance tracking

**Components**:
- Check-in/check-out
- Attendance history
- Attendance reports
- Working hours calculation
- Attendance statistics

**Key Files**:
- Models: `Attendance`
- Views: `attendance_checkin`, `attendance_checkout`, etc.
- Serializers: `AttendanceSerializer`

---

### Module 5: Leave Management
**Purpose**: Leave request and approval system

**Components**:
- Leave request submission
- Leave approval/rejection
- Leave balance tracking
- Leave history

**Key Files**:
- Models: `LeaveRequest`
- Views: `leave_request_create`, `leave_request_approve`, etc.
- Serializers: `LeaveRequestSerializer`

---

### Module 6: Notification System
**Purpose**: Internal communication

**Components**:
- Notification creation
- Broadcast announcements
- Read/unread tracking
- Notification types

**Key Files**:
- Models: `Notification`
- Views: `notification_list`, `notification_broadcast`, etc.
- Serializers: `NotificationSerializer`

---

### Module 7: Reporting System
**Purpose**: Generate various reports

**Components**:
- Employee reports
- Attendance reports
- Productivity reports
- Project reports
- Report download

**Key Files**:
- Models: `Report`
- Views: `report_generate`, `report_download`, etc.
- Serializers: `ReportSerializer`

---

### Module 8: Job Management
**Purpose**: Job posting and application tracking

**Components**:
- Job opening creation
- Application submission
- Application status tracking
- Resume upload

**Key Files**:
- Models: `JobOpening`, `JobApplication`
- Views: `job_opening_create`, `job_application_submit`, etc.
- Serializers: `JobOpeningSerializer`, `JobApplicationSerializer`

---

### Module 9: Profile Management
**Purpose**: Employee profile management

**Components**:
- Profile view/update
- Password change
- Profile image upload
- Resume upload

**Key Files**:
- Views: `profile_view`, `profile_update`, `profile_upload_image`, etc.
- Serializers: `EmployeeProfileSerializer`

---

### Module 10: Dashboard Analytics
**Purpose**: Role-specific dashboards

**Components**:
- Admin dashboard
- Management dashboard
- User dashboard
- Productivity analytics
- Company analytics

**Key Files**:
- Views: `admin_dashboard`, `management_dashboard`, `user_dashboard`
- Utils: `get_admin_dashboard_data()`, etc.

---

### Module 11: Security & Monitoring
**Purpose**: Security logging and monitoring

**Components**:
- Security logs
- Activity monitoring
- Suspicious activity detection
- Security alerts

**Key Files**:
- Models: `SecurityLog`
- Views: `security_logs`, `security_alerts`, etc.
- Utils: `log_security_event()`, `check_suspicious_activity()`

---

## 7. SECURITY ARCHITECTURE

### Authentication
- **Method**: Email + Password (plain text - for development)
- **Production**: Should implement JWT or session-based auth
- **Role Detection**: Automatic based on email domain

### Data Validation
- **Serializer Level**: DRF serializers validate all input
- **Model Level**: Database constraints (unique, required, etc.)
- **Custom Validation**: Email domain validation, date range validation

### File Upload Security
- **Allowed Types**: Images (profiles), PDFs/DOC (resumes)
- **Size Limits**: 10MB max
- **Storage**: Local media directory
- **Production**: Should use cloud storage (AWS S3, etc.)

### CORS Configuration
- **Development**: Allow all origins
- **Production**: Restrict to specific frontend domain

### SQL Injection Prevention
- **ORM**: Django ORM prevents SQL injection
- **Parameterized Queries**: All queries use ORM

### Security Logging
- **Events Logged**: Login, logout, failed login, password change, data access
- **Suspicious Activity**: Multiple failed logins, unusual access patterns
- **Monitoring**: Real-time activity monitoring

---

## 🎯 BEST PRACTICES IMPLEMENTED

1. ✅ **Modular Design**: Separated concerns by module
2. ✅ **DRY Principle**: Reusable serializers and utils
3. ✅ **RESTful API**: Standard HTTP methods and status codes
4. ✅ **Error Handling**: Consistent error responses
5. ✅ **Code Comments**: Inline documentation throughout
6. ✅ **Scalability**: Designed for growth
7. ✅ **Maintainability**: Clear structure and naming
8. ✅ **Security**: Input validation and logging

---

## 🚀 FUTURE ENHANCEMENTS

1. **JWT Authentication**: Replace plain password with JWT tokens
2. **Password Hashing**: Use Django's built-in password hashing
3. **Caching**: Implement Redis for performance
4. **Celery**: Background tasks for reports and emails
5. **WebSockets**: Real-time notifications
6. **API Versioning**: /api/v1/, /api/v2/
7. **Rate Limiting**: Prevent API abuse
8. **Pagination**: Optimize large data sets
9. **Search Optimization**: Elasticsearch integration
10. **Cloud Storage**: AWS S3 for file uploads

---

**Architecture Documentation Complete!** 🎉
