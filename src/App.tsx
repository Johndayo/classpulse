import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TeacherLogin from "./pages/TeacherLogin";
import ParentLogin from "./pages/ParentLogin";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentList from "./pages/StudentList";
import AddAssessment from "./pages/AddAssessment";
import Analytics from "./pages/Analytics";
import StudentDetail from "./pages/StudentDetail";
import InterventionLog from "./pages/InterventionLog";
import ParentDashboard from "./pages/ParentDashboard";
import NotFound from "./pages/NotFound";
import AttendanceRegister from "./pages/AttendanceRegister";
import CreateClass from "./pages/CreateClass";
import ClassDetail from "./pages/ClassDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TeacherLogin />} />
          <Route path="/parent/login" element={<ParentLogin />} />
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/teacher/students" element={<StudentList />} />
          <Route path="/teacher/add-assessment" element={<AddAssessment />} />
          <Route path="/teacher/analytics" element={<Analytics />} />
          <Route path="/teacher/student/:id" element={<StudentDetail />} />
          <Route path="/teacher/interventions" element={<InterventionLog />} />
          <Route path="/teacher/attendance" element={<AttendanceRegister />} />
          <Route path="/teacher/classes/new" element={<CreateClass />} />
          <Route path="/teacher/classes/:id/add" element={<CreateClass />} />
          <Route path="/teacher/classes/:id" element={<ClassDetail />} />
          <Route path="/parent/dashboard" element={<ParentDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
