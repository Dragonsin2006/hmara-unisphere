import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { StudentDashboard } from "./pages/StudentDashboard";
import { TeacherDashboard } from "./pages/TeacherDashboard";
import { AdminDashboard } from "./pages/AdminDashboard";
import { CoursesList } from "./pages/CoursesList";
import { CourseDetail } from "./pages/CourseDetail";
import { Chat } from "./pages/Chat";
import { AssignmentList } from "./pages/AssignmentList";
import { AssignmentDetail } from "./pages/AssignmentDetail";
import { Groups } from "./pages/Groups";
import { Portal } from "./pages/Portal";
import { Analytics } from "./pages/Analytics";
import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Welcome } from "./pages/Welcome";
import { SearchResults } from "./pages/SearchResults";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Welcome,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/app",
    Component: DashboardLayout,
    children: [
      { index: true, Component: StudentDashboard },
      { path: "dashboard", Component: StudentDashboard },
      { path: "teacher", Component: TeacherDashboard },
      { path: "admin", Component: AdminDashboard },
      { path: "courses", Component: CoursesList },
      { path: "courses/:id", Component: CourseDetail },
      { path: "chat", Component: Chat },
      { path: "assignments", Component: AssignmentList },
      { path: "assignments/:id", Component: AssignmentDetail },
      { path: "groups", Component: Groups },
      { path: "portal", Component: Portal },
      { path: "analytics", Component: Analytics },
      { path: "profile", Component: Profile },
      { path: "settings", Component: Settings },
      { path: "search", Component: SearchResults },
    ],
  },
]);