import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/common/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DarulIftaPage from './pages/DarulIftaPage';
import DepartmentsPage from './pages/DepartmentsPage';
import DepartmentDetailPage from './pages/DepartmentDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import WelfarePage from './pages/WelfarePage';
import CoursesPage from './pages/CoursesPage';
import MediaPage from './pages/MediaPage';
import DonatePage from './pages/DonatePage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProtectedRoute from './components/admin/ProtectedRoute';

function PublicPage({ children }) {
  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicPage><HomePage /></PublicPage>} />
      <Route path="/about" element={<PublicPage><AboutPage /></PublicPage>} />
      <Route path="/darul-ifta" element={<PublicPage><DarulIftaPage /></PublicPage>} />
      <Route path="/departments" element={<PublicPage><DepartmentsPage /></PublicPage>} />
      <Route path="/departments/:slug" element={<PublicPage><DepartmentDetailPage /></PublicPage>} />
      <Route path="/projects" element={<PublicPage><ProjectsPage /></PublicPage>} />
      <Route path="/welfare" element={<PublicPage><WelfarePage /></PublicPage>} />
      <Route path="/courses" element={<PublicPage><CoursesPage /></PublicPage>} />
      <Route path="/media" element={<PublicPage><MediaPage /></PublicPage>} />
      <Route path="/donate" element={<PublicPage><DonatePage /></PublicPage>} />
      <Route path="/contact" element={<PublicPage><ContactPage /></PublicPage>} />

      {/* Admin CMS */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
