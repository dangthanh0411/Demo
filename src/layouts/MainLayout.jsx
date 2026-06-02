// src/layouts/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';

const MainLayout = () => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8faf9' }}>
      {/* Sidebar cố định bên trái */}
      <Sidebar />

      {/* Vùng nội dung bên phải gồm Header + Ruột trang con */}
      <div className="d-flex flex-column flex-grow-1" style={{ overflowX: 'hidden' }}>
        <Header />
        
        {/* Nơi render các trang con như Dashboard, Semesters... */}
        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;