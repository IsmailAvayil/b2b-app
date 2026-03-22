import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Home, PieChart, Users, LogOut, Activity, Bell } from 'lucide-react';
import { showLocalNotification, requestNotificationPermission } from '@/lib/notifications';
import { useEffect } from 'react';
import './Layout.css';

export const Layout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Attempt to request permission silently on dashboard load if not determined
    requestNotificationPermission();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleTestNotification = () => {
    showLocalNotification('Critical Condition Alert', 'Patient Robert Johnson in Ward 3 requires immediate attention.');
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <Home size={20} /> },
    { path: '/patients', label: 'Patients', icon: <Users size={20} /> },
    { path: '/analytics', label: 'Analytics', icon: <PieChart size={20} /> },
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <Activity color="var(--primary)" size={32} />
          <h2>HealthcareOS</h2>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="avatar flex-center">{user?.displayName?.charAt(0) || 'U'}</div>
            <div className="user-details">
              <span className="user-name">{user?.displayName || 'User'}</span>
              <span className="user-role">Administrator</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header glass-panel">
          <h2 className="page-title">{navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}</h2>
          <div className="header-actions">
            <button 
              onClick={handleTestNotification}
              className="notification-btn"
              title="Test Local Notification"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative', padding: '0.5rem', color: 'var(--text-muted)' }}
            >
              <Bell size={24} />
              <span style={{ position: 'absolute', top: '6px', right: '8px', width: '10px', height: '10px', background: 'var(--danger)', borderRadius: 'var(--radius-full)', border: '2px solid var(--surface)' }}></span>
            </button>
          </div>
        </header>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
