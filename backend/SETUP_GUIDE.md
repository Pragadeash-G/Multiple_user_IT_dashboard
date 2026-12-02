# 🚀 COMPLETE BACKEND SETUP GUIDE
## Enterprise Employee Management System - Django + MySQL Backend

---

## 📋 TABLE OF CONTENTS
1. [Prerequisites](#prerequisites)
2. [MySQL Database Setup](#mysql-database-setup)
3. [Python Environment Setup](#python-environment-setup)
4. [Django Configuration](#django-configuration)
5. [Database Migration](#database-migration)
6. [Running the Server](#running-the-server)
7. [Testing APIs](#testing-apis)
8. [Troubleshooting](#troubleshooting)

---

## 1. PREREQUISITES

### Required Software:
- **Python 3.8+** (Download: https://www.python.org/downloads/)
- **MySQL 8.0+** (Download: https://dev.mysql.com/downloads/mysql/)
- **MySQL Workbench** (Download: https://dev.mysql.com/downloads/workbench/)
- **Postman** (Optional, for API testing: https://www.postman.com/downloads/)

### Check Installations:
```bash
python --version
mysql --version
```

---

## 2. MYSQL DATABASE SETUP

### Step 1: Open MySQL Workbench
1. Launch MySQL Workbench
2. Connect to your local MySQL server (usually `localhost:3306`)
3. Enter your MySQL root password

### Step 2: Create Database
Run this SQL command in MySQL Workbench:

```sql
CREATE DATABASE IT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 3: Verify Database Creation
```sql
SHOW DATABASES;
```
You should see `IT` in the list.

### Step 4: Create MySQL User (Optional but Recommended)
```sql
CREATE USER 'django_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON IT.* TO 'django_user'@'localhost';
FLUSH PRIVILEGES;
```

---

## 3. PYTHON ENVIRONMENT SETUP

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv venv

# Mac/Linux
python3 -m venv venv
```

### Step 3: Activate Virtual Environment
```bash
# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

### Step 4: Install Required Packages
```bash
pip install django==6.0.5
pip install djangorestframework
pip install django-cors-headers
pip install mysqlclient
pip install Pillow
```

### Alternative: Install from requirements.txt
Create `requirements.txt`:
```txt
Django==6.0.5
djangorestframework==3.14.0
django-cors-headers==4.3.1
mysqlclient==2.2.0
Pillow==10.2.0
```

Then install:
```bash
pip install -r requirements.txt
```

---

## 4. DJANGO CONFIGURATION

### Step 1: Update Database Settings
Open `backend/core/settings.py` and verify/update:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'IT',
        'USER': 'root',  # or 'django_user' if you created one
        'PASSWORD': 'your_mysql_password',  # YOUR MySQL password
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

### Step 2: Create Media Directory
```bash
# From backend directory
mkdir media
mkdir media/profiles
mkdir media/resumes
mkdir media/reports
mkdir media/applications
```

---

## 5. DATABASE MIGRATION

### Step 1: Make Migrations
```bash
python manage.py makemigrations
```

Expected output:
```
Migrations for 'api':
  api/migrations/0004_....py
    - Create model Team
    - Create model Project
    - Create model Task
    - ... (all models)
```

### Step 2: Apply Migrations
```bash
python manage.py migrate
```

Expected output:
```
Running migrations:
  Applying api.0004_....... OK
  ... (all migrations applied)
```

### Step 3: Verify Tables in MySQL
Open MySQL Workbench and run:
```sql
USE IT;
SHOW TABLES;
```

You should see tables like:
- `api_employee`
- `api_team`
- `api_project`
- `api_task`
- `api_attendance`
- `api_leaverequest`
- `api_notification`
- `api_report`
- `api_securitylog`
- `api_jobopening`
- `api_jobapplication`

---

## 6. RUNNING THE SERVER

### Step 1: Start Django Development Server
```bash
python manage.py runserver
```

Expected output:
```
Django version 6.0.5, using settings 'core.settings'
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

### Step 2: Verify Server is Running
Open browser and visit:
- **API Root**: http://127.0.0.1:8000/api/
- **Admin Panel**: http://127.0.0.1:8000/admin/

### Step 3: Create Superuser (Optional)
```bash
python manage.py createsuperuser
```

---

## 7. TESTING APIS

### Test 1: Register a User
**Endpoint**: `POST http://127.0.0.1:8000/api/register/`

**Request Body**:
```json
{
    "name": "John Doe",
    "email": "john@admin.com",
    "password": "password123"
}
```

**Expected Response**:
```json
{
    "success": true,
    "message": "User Registered Successfully"
}
```

### Test 2: Login
**Endpoint**: `POST http://127.0.0.1:8000/api/login/`

**Request Body**:
```json
{
    "email": "john@admin.com",
    "password": "password123"
}
```

**Expected Response**:
```json
{
    "success": true,
    "role": "admin",
    "name": "John Doe"
}
```

### Test 3: Get Employee List
**Endpoint**: `GET http://127.0.0.1:8000/api/employees/`

**Expected Response**:
```json
{
    "success": true,
    "count": 1,
    "employees": [...]
}
```

---

## 8. TROUBLESHOOTING

### Issue 1: "mysqlclient" Installation Error
**Solution**:
```bash
# Windows: Install Visual C++ Build Tools
# Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/

# Mac:
brew install mysql

# Linux:
sudo apt-get install python3-dev default-libmysqlclient-dev build-essential
```

### Issue 2: "Access denied for user 'root'@'localhost'"
**Solution**: Check your MySQL password in `settings.py`

### Issue 3: "No module named 'PIL'"
**Solution**:
```bash
pip install Pillow
```

### Issue 4: Port 8000 Already in Use
**Solution**:
```bash
# Run on different port
python manage.py runserver 8001
```

### Issue 5: CORS Errors from Frontend
**Solution**: Verify `django-cors-headers` is installed and configured in `settings.py`

---

## ✅ VERIFICATION CHECKLIST

- [ ] MySQL database "IT" created
- [ ] Virtual environment activated
- [ ] All packages installed
- [ ] Database settings configured
- [ ] Migrations applied successfully
- [ ] Server running without errors
- [ ] Login API working
- [ ] Employee list API working

---

## 🎯 NEXT STEPS

1. **Test all API endpoints** using Postman (see API_DOCUMENTATION.md)
2. **Connect React frontend** to backend APIs
3. **Test file uploads** (profile images, resumes)
4. **Configure production settings** when deploying

---

## 📞 SUPPORT

If you encounter issues:
1. Check the error message carefully
2. Verify all prerequisites are installed
3. Ensure MySQL is running
4. Check database credentials in settings.py
5. Review Django logs in terminal

---

**Setup Complete! Your backend is ready to use.** 🎉
