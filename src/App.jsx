import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppShell from './components/AppShell';

import PublicHome from './pages/PublicHome';
import PublicAsset from './pages/PublicAsset';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Assets from './pages/Assets';
import AssetDetail from './pages/AssetDetail';
import Issues from './pages/Issues';
import IssueDetail from './pages/IssueDetail';
import Technicians from './pages/Technicians';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes — no login required */}
          <Route path="/" element={<PublicHome />} />
          <Route path="/asset/:assetCode" element={<PublicAsset />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Internal routes — Admin + Technician */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AppShell><Dashboard /></AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/assets"
            element={
              <ProtectedRoute>
                <AppShell><Assets /></AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/assets/:id"
            element={
              <ProtectedRoute>
                <AppShell><AssetDetail /></AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/issues"
            element={
              <ProtectedRoute>
                <AppShell><Issues /></AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/issues/:id"
            element={
              <ProtectedRoute>
                <AppShell><IssueDetail /></AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/technicians"
            element={
              <ProtectedRoute roles={['admin']}>
                <AppShell><Technicians /></AppShell>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
