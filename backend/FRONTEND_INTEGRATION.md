# 🔗 FRONTEND INTEGRATION GUIDE
## Connecting React Frontend to Django Backend

---

## 📋 TABLE OF CONTENTS
1. [Setup](#setup)
2. [API Service Configuration](#api-service-configuration)
3. [Module-by-Module Integration](#module-by-module-integration)
4. [File Upload Examples](#file-upload-examples)
5. [Error Handling](#error-handling)

---

## 1. SETUP

### Install Axios in Frontend
```bash
cd frontend
npm install axios
```

### Create API Configuration File
Create `frontend/src/services/api.js`:

```javascript
import axios from 'axios';

// Base API URL
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
```

---

## 2. API SERVICE CONFIGURATION

Create `frontend/src/services/apiService.js`:

```javascript
import api from './api';

// ==================== AUTHENTICATION ====================

export const authService = {
    register: (data) => api.post('/register/', data),
    login: (data) => api.post('/login/', data),
};

// ==================== EMPLOYEE MANAGEMENT ====================

export const employeeService = {
    getAll: (params) => api.get('/employees/', { params }),
    getById: (id) => api.get(`/employees/${id}/`),
    create: (data) => api.post('/employees/create/', data),
    update: (id, data) => api.put(`/employees/${id}/update/`, data),
    delete: (id) => api.delete(`/employees/${id}/delete/`),
    promote: (id, data) => api.post(`/employees/${id}/promote/`, data),
    search: (query) => api.get(`/employees/search/?q=${query}`),
    getStatistics: () => api.get('/employees/statistics/'),
};

// ==================== TEAM MANAGEMENT ====================

export const teamService = {
    getAll: () => api.get('/teams/'),
    create: (data) => api.post('/teams/create/', data),
    addMember: (teamId, employeeId) => 
        api.post(`/teams/${teamId}/add-member/`, { employee_id: employeeId }),
    removeMember: (teamId, employeeId) => 
        api.delete(`/teams/${teamId}/remove-member/${employeeId}/`),
    getPerformance: (teamId) => api.get(`/teams/${teamId}/performance/`),
};

// ==================== PROJECT & TASK MANAGEMENT ====================

export const projectService = {
    getAll: (params) => api.get('/projects/', { params }),
    getById: (id) => api.get(`/projects/${id}/`),
    create: (data) => api.post('/projects/create/', data),
    update: (id, data) => api.put(`/projects/${id}/update/`, data),
};

export const taskService = {
    getAll: (params) => api.get('/tasks/', { params }),
    getById: (id) => api.get(`/tasks/${id}/`),
    create: (data) => api.post('/tasks/create/', data),
    update: (id, data) => api.put(`/tasks/${id}/update/`, data),
    getStatistics: (employeeId) => 
        api.get('/tasks/statistics/', { params: { employee_id: employeeId } }),
};

// ==================== ATTENDANCE MANAGEMENT ====================

export const attendanceService = {
    checkIn: (employeeId) => api.post('/attendance/checkin/', { employee_id: employeeId }),
    checkOut: (employeeId) => api.post('/attendance/checkout/', { employee_id: employeeId }),
    getAll: (params) => api.get('/attendance/', { params }),
    getStatistics: (params) => api.get('/attendance/statistics/', { params }),
    getReport: (params) => api.get('/attendance/report/', { params }),
};

// ==================== LEAVE MANAGEMENT ====================

export const leaveService = {
    getAll: (params) => api.get('/leave-requests/', { params }),
    create: (data) => api.post('/leave-requests/create/', data),
    approve: (id, approvedBy) => 
        api.post(`/leave-requests/${id}/approve/`, { approved_by: approvedBy }),
    reject: (id, approvedBy, reason) => 
        api.post(`/leave-requests/${id}/reject/`, { 
            approved_by: approvedBy, 
            rejection_reason: reason 
        }),
};

// ==================== NOTIFICATIONS ====================

export const notificationService = {
    getAll: (employeeId, isRead) => 
        api.get('/notifications/', { params: { employee_id: employeeId, is_read: isRead } }),
    create: (data) => api.post('/notifications/create/', data),
    markAsRead: (id) => api.post(`/notifications/${id}/mark-read/`),
    broadcast: (data) => api.post('/notifications/broadcast/', data),
};

// ==================== REPORTS ====================

export const reportService = {
    getAll: (params) => api.get('/reports/', { params }),
    generate: (data) => api.post('/reports/generate/', data),
    download: (id) => api.get(`/reports/${id}/download/`),
};

// ==================== JOB OPENINGS & APPLICATIONS ====================

export const jobService = {
    getOpenings: (params) => api.get('/job-openings/', { params }),
    getOpeningDetail: (id) => api.get(`/job-openings/${id}/`),
    createOpening: (data) => api.post('/job-openings/create/', data),
    submitApplication: (data) => {
        const formData = new FormData();
        Object.keys(data).forEach(key => formData.append(key, data[key]));
        return api.post('/job-applications/submit/', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    getApplications: (params) => api.get('/job-applications/', { params }),
    updateApplicationStatus: (id, data) => 
        api.put(`/job-applications/${id}/update-status/`, data),
};

// ==================== PROFILE MANAGEMENT ====================

export const profileService = {
    get: (id) => api.get(`/profile/${id}/`),
    update: (id, data) => api.put(`/profile/${id}/update/`, data),
    changePassword: (id, oldPassword, newPassword) => 
        api.post(`/profile/${id}/change-password/`, { 
            old_password: oldPassword, 
            new_password: newPassword 
        }),
    uploadImage: (id, file) => {
        const formData = new FormData();
        formData.append('profile_image', file);
        return api.post(`/profile/${id}/upload-image/`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    uploadResume: (id, file) => {
        const formData = new FormData();
        formData.append('resume', file);
        return api.post(`/profile/${id}/upload-resume/`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
};

// ==================== DASHBOARDS ====================

export const dashboardService = {
    getAdminDashboard: () => api.get('/dashboard/admin/'),
    getManagementDashboard: () => api.get('/dashboard/management/'),
    getUserDashboard: (employeeId) => api.get(`/dashboard/user/${employeeId}/`),
    getProductivityAnalytics: (params) => api.get('/analytics/productivity/', { params }),
    getCompanyAnalytics: () => api.get('/analytics/company/'),
};

// ==================== SECURITY & MONITORING ====================

export const securityService = {
    getLogs: (params) => api.get('/security/logs/', { params }),
    createLog: (data) => api.post('/security/logs/create/', data),
    getAlerts: () => api.get('/security/alerts/'),
    getActivityMonitoring: (limit) => 
        api.get('/security/activity-monitoring/', { params: { limit } }),
};
```

---

## 3. MODULE-BY-MODULE INTEGRATION

### Admin Dashboard (`Admin_dashboard.jsx`)

```javascript
import React, { useState, useEffect } from 'react';
import { dashboardService } from '../services/apiService';

function Admin_dashboard() {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await dashboardService.getAdminDashboard();
            if (response.data.success) {
                setDashboardData(response.data.dashboard);
            }
        } catch (error) {
            console.error('Error fetching dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Employees</h3>
                    <p>{dashboardData?.total_employees}</p>
                </div>
                <div className="stat-card">
                    <h3>Active Projects</h3>
                    <p>{dashboardData?.active_projects}</p>
                </div>
                <div className="stat-card">
                    <h3>Active Tasks</h3>
                    <p>{dashboardData?.active_tasks}</p>
                </div>
                <div className="stat-card">
                    <h3>Attendance Today</h3>
                    <p>{dashboardData?.attendance_percentage}%</p>
                </div>
            </div>
        </div>
    );
}

export default Admin_dashboard;
```

---

### Team Management (`Team_management.jsx`)

```javascript
import React, { useState, useEffect } from 'react';
import { teamService, employeeService } from '../services/apiService';

function Team_management() {
    const [teams, setTeams] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [newTeam, setNewTeam] = useState({
        team_name: '',
        team_lead: '',
        description: '',
        department: ''
    });

    useEffect(() => {
        fetchTeams();
        fetchEmployees();
    }, []);

    const fetchTeams = async () => {
        try {
            const response = await teamService.getAll();
            if (response.data.success) {
                setTeams(response.data.teams);
            }
        } catch (error) {
            console.error('Error fetching teams:', error);
        }
    };

    const fetchEmployees = async () => {
        try {
            const response = await employeeService.getAll();
            if (response.data.success) {
                setEmployees(response.data.employees);
            }
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    };

    const handleCreateTeam = async (e) => {
        e.preventDefault();
        try {
            const response = await teamService.create(newTeam);
            if (response.data.success) {
                alert('Team created successfully!');
                fetchTeams();
                setNewTeam({ team_name: '', team_lead: '', description: '', department: '' });
            }
        } catch (error) {
            console.error('Error creating team:', error);
            alert('Failed to create team');
        }
    };

    const handleAddMember = async (teamId, employeeId) => {
        try {
            const response = await teamService.addMember(teamId, employeeId);
            if (response.data.success) {
                alert('Member added successfully!');
                fetchTeams();
            }
        } catch (error) {
            console.error('Error adding member:', error);
            alert('Failed to add member');
        }
    };

    return (
        <div className="team-management">
            <h1>Team Management</h1>
            
            {/* Create Team Form */}
            <form onSubmit={handleCreateTeam}>
                <input
                    type="text"
                    placeholder="Team Name"
                    value={newTeam.team_name}
                    onChange={(e) => setNewTeam({...newTeam, team_name: e.target.value})}
                    required
                />
                <select
                    value={newTeam.team_lead}
                    onChange={(e) => setNewTeam({...newTeam, team_lead: e.target.value})}
                    required
                >
                    <option value="">Select Team Lead</option>
                    {employees.map(emp => (
                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                    ))}
                </select>
                <input
                    type="text"
                    placeholder="Department"
                    value={newTeam.department}
                    onChange={(e) => setNewTeam({...newTeam, department: e.target.value})}
                />
                <textarea
                    placeholder="Description"
                    value={newTeam.description}
                    onChange={(e) => setNewTeam({...newTeam, description: e.target.value})}
                />
                <button type="submit">Create Team</button>
            </form>

            {/* Teams List */}
            <div className="teams-list">
                {teams.map(team => (
                    <div key={team.id} className="team-card">
                        <h3>{team.team_name}</h3>
                        <p>Lead: {team.team_lead_name}</p>
                        <p>Members: {team.member_count}</p>
                        <p>Department: {team.department}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Team_management;
```

---

### Attendance User (`Attendance_user.jsx`)

```javascript
import React, { useState, useEffect } from 'react';
import { attendanceService } from '../services/apiService';

function Attendance_user() {
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [checkedIn, setCheckedIn] = useState(false);
    const employeeId = 5; // Get from auth context/localStorage

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const response = await attendanceService.getAll({ employee_id: employeeId });
            if (response.data.success) {
                setAttendanceRecords(response.data.attendance);
                // Check if already checked in today
                const today = new Date().toISOString().split('T')[0];
                const todayRecord = response.data.attendance.find(
                    record => record.date === today
                );
                setCheckedIn(todayRecord && !todayRecord.check_out_time);
            }
        } catch (error) {
            console.error('Error fetching attendance:', error);
        }
    };

    const handleCheckIn = async () => {
        try {
            const response = await attendanceService.checkIn(employeeId);
            if (response.data.success) {
                alert('Check-in successful!');
                setCheckedIn(true);
                fetchAttendance();
            }
        } catch (error) {
            console.error('Error checking in:', error);
            alert(error.response?.data?.message || 'Check-in failed');
        }
    };

    const handleCheckOut = async () => {
        try {
            const response = await attendanceService.checkOut(employeeId);
            if (response.data.success) {
                alert('Check-out successful!');
                setCheckedIn(false);
                fetchAttendance();
            }
        } catch (error) {
            console.error('Error checking out:', error);
            alert(error.response?.data?.message || 'Check-out failed');
        }
    };

    return (
        <div className="attendance-user">
            <h1>My Attendance</h1>
            
            <div className="attendance-actions">
                {!checkedIn ? (
                    <button onClick={handleCheckIn} className="btn-checkin">
                        Check In
                    </button>
                ) : (
                    <button onClick={handleCheckOut} className="btn-checkout">
                        Check Out
                    </button>
                )}
            </div>

            <div className="attendance-history">
                <h2>Attendance History</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                            <th>Working Hours</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendanceRecords.map(record => (
                            <tr key={record.id}>
                                <td>{record.date}</td>
                                <td>{record.check_in_time || '-'}</td>
                                <td>{record.check_out_time || '-'}</td>
                                <td>{record.working_hours || '-'}</td>
                                <td>{record.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Attendance_user;
```

---

### My Tasks (`Mytask_user.jsx`)

```javascript
import React, { useState, useEffect } from 'react';
import { taskService } from '../services/apiService';

function Mytask_user() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const employeeId = 5; // Get from auth context

    useEffect(() => {
        fetchTasks();
    }, [filter]);

    const fetchTasks = async () => {
        try {
            const params = { assigned_to: employeeId };
            if (filter !== 'all') {
                params.status = filter;
            }
            
            const response = await taskService.getAll(params);
            if (response.data.success) {
                setTasks(response.data.tasks);
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const handleUpdateTask = async (taskId, status, progress) => {
        try {
            const response = await taskService.update(taskId, { 
                status, 
                progress_percentage: progress 
            });
            if (response.data.success) {
                alert('Task updated successfully!');
                fetchTasks();
            }
        } catch (error) {
            console.error('Error updating task:', error);
            alert('Failed to update task');
        }
    };

    return (
        <div className="mytask-user">
            <h1>My Tasks</h1>
            
            <div className="task-filters">
                <button onClick={() => setFilter('all')}>All</button>
                <button onClick={() => setFilter('pending')}>Pending</button>
                <button onClick={() => setFilter('in_progress')}>In Progress</button>
                <button onClick={() => setFilter('completed')}>Completed</button>
            </div>

            <div className="tasks-list">
                {tasks.map(task => (
                    <div key={task.id} className="task-card">
                        <h3>{task.task_title}</h3>
                        <p>Project: {task.project_name}</p>
                        <p>Priority: {task.priority}</p>
                        <p>Due Date: {task.due_date}</p>
                        <p>Progress: {task.progress_percentage}%</p>
                        <div className="task-actions">
                            <select 
                                value={task.status}
                                onChange={(e) => handleUpdateTask(
                                    task.id, 
                                    e.target.value, 
                                    task.progress_percentage
                                )}
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="review">Under Review</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Mytask_user;
```

---

## 4. FILE UPLOAD EXAMPLES

### Profile Image Upload

```javascript
const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
        const response = await profileService.uploadImage(employeeId, file);
        if (response.data.success) {
            alert('Profile image uploaded successfully!');
            // Update UI with new image URL
            setProfileImage(response.data.profile_image_url);
        }
    } catch (error) {
        console.error('Error uploading image:', error);
        alert('Failed to upload image');
    }
};

// JSX
<input 
    type="file" 
    accept="image/*" 
    onChange={handleImageUpload} 
/>
```

### Resume Upload

```javascript
const handleResumeUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
        const response = await profileService.uploadResume(employeeId, file);
        if (response.data.success) {
            alert('Resume uploaded successfully!');
            setResumeUrl(response.data.resume_url);
        }
    } catch (error) {
        console.error('Error uploading resume:', error);
        alert('Failed to upload resume');
    }
};

// JSX
<input 
    type="file" 
    accept=".pdf,.doc,.docx" 
    onChange={handleResumeUpload} 
/>
```

---

## 5. ERROR HANDLING

### Global Error Handler

```javascript
// Add to api.js
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response) {
            // Server responded with error
            console.error('API Error:', error.response.data);
            
            if (error.response.status === 404) {
                alert('Resource not found');
            } else if (error.response.status === 400) {
                alert('Invalid request: ' + JSON.stringify(error.response.data.errors || error.response.data.message));
            } else if (error.response.status === 500) {
                alert('Server error. Please try again later.');
            }
        } else if (error.request) {
            // Request made but no response
            alert('Network error. Please check your connection.');
        }
        return Promise.reject(error);
    }
);
```

---

## 🎯 INTEGRATION CHECKLIST

- [ ] Install axios in frontend
- [ ] Create api.js configuration
- [ ] Create apiService.js with all services
- [ ] Update each React component to use API services
- [ ] Test login flow
- [ ] Test employee CRUD operations
- [ ] Test file uploads
- [ ] Test dashboard data loading
- [ ] Implement error handling
- [ ] Add loading states

---

**Frontend Integration Complete!** 🎉
