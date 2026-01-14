import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthPage } from './AuthPage';
import { HomePage } from './HomePage';

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
