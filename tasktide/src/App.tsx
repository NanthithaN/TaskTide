import { Navigate, Route, Routes } from 'react-router';
import { AppLayout, ProtectedRoute } from './components';
import { LoginPage } from './pages/Login';
import { NotFoundPage } from './pages/NotFound';
import { TaskFormPage } from './pages/TaskForm';
import { TaskDetailPage, TasksPage } from './pages/Tasks';

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/tasks/new" element={<TaskFormPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/tasks" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
