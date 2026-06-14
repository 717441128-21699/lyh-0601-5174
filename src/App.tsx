import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import MainLayout from '@/components/Layout';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import SalesAnalysis from '@/pages/SalesAnalysis';
import WelfareManagement from '@/pages/WelfareManagement';
import WarningCenter from '@/pages/WarningCenter';
import ApprovalManagement from '@/pages/ApprovalManagement';
import BudgetPlan from '@/pages/BudgetPlan';
import OperationReports from '@/pages/OperationReports';
import ProvinceDetail from '@/pages/ProvinceDetail';
import { useAuthStore, initializeAuth } from '@/store/useAuthStore';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function RedirectIfAuthenticated({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            <RedirectIfAuthenticated>
              <Login />
            </RedirectIfAuthenticated>
          }
        />

        <Route
          element={
            <RequireAuth>
              <MainLayout />
            </RequireAuth>
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/sales" element={<SalesAnalysis />} />
          <Route path="/welfare" element={<WelfareManagement />} />
          <Route path="/warnings" element={<WarningCenter />} />
          <Route path="/approvals" element={<ApprovalManagement />} />
          <Route path="/budget" element={<BudgetPlan />} />
          <Route path="/reports" element={<OperationReports />} />
          <Route path="/province/:id" element={<ProvinceDetail />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}
