import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { DivWrapper as MainPage } from './index'; // 메인 페이지
import LoginPage from './pages/LoginPage'; // 로그인 페이지

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* 로그인 성공 후 이동할 관리자 페이지 경로 (예시) */}
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
      </Routes>
    </Router>
  );
}

export default App;