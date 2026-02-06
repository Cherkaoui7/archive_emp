import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { EmployeesProvider } from './contexts/EmployeesContext';
import { LeaveProvider } from './contexts/LeaveContext';
import { DocumentProvider } from './contexts/DocumentContext';
import { ToastProvider } from './components/Toast';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import EmployeeDetails from './pages/EmployeeDetails';
import Leaves from './pages/Leaves';
import Documents from './pages/Documents';
import Reports from './pages/Reports';
import ImportExport from './pages/ImportExport';
import About from './pages/About';

function App() {
  return (
    <ToastProvider>
      <ThemeProvider>
        <AuthProvider>
          <EmployeesProvider>
            <LeaveProvider>
              <DocumentProvider>
                <BrowserRouter>
                  <Routes>
                    <Route path="/login" element={<Login />} />
                    
                    <Route path="/" element={
                      <ProtectedRoute>
                        <Layout><Dashboard /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/employees" element={
                      <ProtectedRoute>
                        <Layout><EmployeeList /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/employees/:id" element={
                      <ProtectedRoute>
                        <Layout><EmployeeDetails /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/employees/:id/edit" element={
                      <ProtectedRoute>
                        <Layout><EditEmployee /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/add" element={
                      <ProtectedRoute>
                        <Layout><AddEmployee /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/conges" element={
                      <ProtectedRoute>
                        <Layout><Leaves /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/conges/new" element={
                      <ProtectedRoute>
                        <Layout><Leaves showFormInitially={true} /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/documents" element={
                      <ProtectedRoute>
                        <Layout><Documents /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/reports" element={
                      <ProtectedRoute>
                        <Layout><Reports /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/import-export" element={
                      <ProtectedRoute>
                        <Layout><ImportExport /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/about" element={
                      <ProtectedRoute>
                        <Layout><About /></Layout>
                      </ProtectedRoute>
                    } />
                    
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </BrowserRouter>
              </DocumentProvider>
            </LeaveProvider>
          </EmployeesProvider>
        </AuthProvider>
      </ThemeProvider>
    </ToastProvider>
  );
}

export default App;
