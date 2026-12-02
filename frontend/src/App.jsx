import { Routes, Route } from "react-router-dom";

/* ================= PAGES ================= */
import Admin_login from "./pages/login";

/* ================= LAYOUTS ================= */
import Admin_layout from "./layouts/Admin_layout";
import User_layout from "./layouts/User_layout";
import Management_layout from "./layouts/Management_layout";

/* ================= ADMIN DASHBOARD ================= */
import Admin_dashboard from "./admin_dasboard/Admin_dashboard";
import Team_management from "./admin_dasboard/Team_management";
import Admin_attendance from "./admin_dasboard/Admin_attendance";
import Project_task from "./admin_dasboard/Project_task";
import Communication_admin from "./admin_dasboard/Communication_admin";
import Report_admin from "./admin_dasboard/Report_admin";
import Profile_admin from "./admin_dasboard/Profile_admin";

/* ================= USER ================= */
import User_form from "./user_dashboard/User_form";
import User_dashboard from "./user_dashboard/User_dashboard";
import Jobopening_user from "./user_dashboard/Jobopening_user";
import Attendance_user from "./user_dashboard/Attendance_user";
import Profile_user from "./user_dashboard/Profile_user";
import Mytask_user from "./user_dashboard/Mytask_user";
import Report_user from "./user_dashboard/Report_user";

/* ================= MANAGEMENT ================= */
import Management_dashboard from "./Management/management._dashboard";
import Employee_management from "./Management/Employee_management";
import Admin_management from "./Management/Admin_management";
import Company_analysis from "./Management/Company_analysis";
import Project_monitoring from "./Management/Project_monitoring";
import Security_control from "./Management/Security_control";
import Report_management from "./Management/Report_management";
import Profile_management from "./Management/Profile_management";

function App() {

  return (

    <Routes>

      {/* ================= LOGIN PAGE ================= */}
      <Route path="/" element={<Admin_login />} />

      <Route path="/login" element={<Admin_login />} />

      {/* ================= USER REGISTER ================= */}
      <Route path="/form" element={<User_form />} />

      {/* ================= USER LAYOUT ================= */}
      <Route
        path="/user_dashboard"
        element={<User_layout />}
      >

        {/* Dashboard */}
        <Route
          index
          element={<User_dashboard />}
        />

        {/* Job Opening */}
        <Route
          path="job_opening"
          element={<Jobopening_user />}
        />

        {/* Attendance */}
        <Route
          path="attendance_user"
          element={<Attendance_user />}
        />

        {/* Profile */}
        <Route
          path="profile_user"
          element={<Profile_user />}
        />

        {/* My Task */}
        <Route
          path="my_task"
          element={<Mytask_user />}
        />

        {/* Reports */}
        <Route
          path="report_user"
          element={<Report_user />}
        />

      </Route>

      {/* ================= MANAGEMENT LAYOUT ================= */}
      <Route
        path="/management_dashboard"
        element={<Management_layout />}
      >

        {/* Dashboard */}
        <Route
          index
          element={<Management_dashboard />}
        />

        {/* Employee Management */}
        <Route
          path="employee_management"
          element={<Employee_management />}
        />

        {/* Admin Management */}
        <Route
          path="admin_management"
          element={<Admin_management />}
        />

        {/* Company Analysis */}
        <Route
          path="company_analysis"
          element={<Company_analysis />}
        />

        {/* Project Monitoring */}
        <Route
          path="project_monitoring"
          element={<Project_monitoring />}
        />

        {/* Security Control */}
        <Route
          path="security_control"
          element={<Security_control />}
        />

        {/* Reports */}
        <Route
          path="report_management"
          element={<Report_management />}
        />

        {/* Profile */}
        <Route
          path="profile_management"
          element={<Profile_management />}
        />

      </Route>

      {/* ================= ADMIN LAYOUT ================= */}
      <Route element={<Admin_layout />}>

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Admin_dashboard />}
        />

        {/* Team Management */}
        <Route
          path="/team_management"
          element={<Team_management />}
        />

        {/* Attendance */}
        <Route
          path="/Admin_attendance"
          element={<Admin_attendance />}
        />

        {/* Project Task */}
        <Route
          path="/project_task"
          element={<Project_task />}
        />

        {/* Communication */}
        <Route
          path="/communication_admin"
          element={<Communication_admin />}
        />

        {/* Reports */}
        <Route
          path="/report_admin"
          element={<Report_admin />}
        />

        {/* Profile */}
        <Route
          path="/profile_admin"
          element={<Profile_admin />}
        />

      </Route>

    </Routes>

  );
}

export default App;