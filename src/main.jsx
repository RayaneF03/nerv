import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  AiPage,
  AlertsPage,
  DashboardPage,
  EmployeePage,
  EmployeesPage,
  ForgotPasswordPage,
  LoginPage,
  MapPage,
  NotFoundPage,
  OccurrencePage,
  ProtectedLayout,
  ProposalPage,
  RegisterPage,
  ResetPasswordPage,
  SettingsPage,
  SimulatorPage,
  WellbeingPage,
} from './App';
import './index.css';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/alertas" element={<AlertsPage />} />
        <Route path="/ocorrencia" element={<OccurrencePage />} />
        <Route path="/funcionarios" element={<EmployeesPage />} />
        <Route path="/funcionario" element={<EmployeePage />} />
        <Route path="/mapa" element={<MapPage />} />
        <Route path="/simulador" element={<SimulatorPage />} />
        <Route path="/configuracoes" element={<SettingsPage />} />
        <Route path="/ia-preventiva" element={<AiPage />} />
        <Route path="/bem-estar" element={<WellbeingPage />} />
        <Route path="/proposta" element={<ProposalPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>,
);
