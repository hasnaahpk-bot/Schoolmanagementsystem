import { Route, Routes } from "react-router-dom";
import Layout from "./Pages/Layout";
import Teacher from "./components/admin/Teacher";
import Students from "./components/admin/Students";
import Settings from "./components/admin/Settings";
import Login from "./components/Login";
import StudentsLayout from "./Pages/StudentsLayout";
import StudSettings from "./components/student/StudSettings";
import Teachers from "./components/student/Teachers";
import TSettings from "./components/teacher/TSettings";
import TStudents from "./components/teacher/TStudents";
import TeacherLayout from "./Pages/TeacherLayout";
import TeacherDash from "./components/teacher/TeacherDash";
import Logout from "./components/Logout";
import LandingPage from "./Pages/LandingPage";
import AdminEvents from "./components/admin/AdminEvents";
import StudentEvents from "./components/student/StudentEvents";
import TeacherEvents from "./components/teacher/TeacherEvents";
import AdminDashboard from "./components/admin/dashboard/AdminDashboard";
import StudentDash from "./components/student/StudentDash";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Login page */}
      <Route path="/login" element={<Login />} />

      {/* Global logout */}
      <Route path="/logout" element={<Logout />} />

      {/* Admin routes */}
      <Route path="/admin" element={<Layout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="teachers" element={<Teacher />} />
        <Route path="students" element={<Students />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="/students" element={<StudentsLayout />}>
        <Route index element={<StudentDash />} /> {/* optional dashboard */}
        <Route path="settings" element={<StudSettings />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="events" element={<StudentEvents />} />
      </Route>

      <Route path="/teachers" element={<TeacherLayout />}>
        <Route index element={<TeacherDash />} /> {/* optional dashboard */}
        <Route path="settings" element={<TSettings />} />
        <Route path="students" element={<TStudents />} />
        <Route path="events" element={<TeacherEvents />} />
      </Route>
    </Routes>
  );
};

export default App;
