import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import './AdminLayout.css';

export const AdminLayout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [lastVisited, setLastVisited] = useState<string[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    setLastVisited(prev => [...prev, location.pathname].slice(-5));
  }, [location.pathname]);

  const handleLogout = () => {
    console.log('Logging out user:', user?.name);
    logout();
    navigate('/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const navItems = [
    { path: '/admin', icon: '📊', label: 'Dashboard' },
    { path: '/admin/orders', icon: '📦', label: 'Orders' },
    { path: '/admin/pizzas', icon: '🍕', label: 'Pizzas' },
    { path: '/admin/toppings', icon: '🧀', label: 'Toppings' },
  ];

  const activeRoute = navItems.find(item => location.pathname === item.path);

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="admin-sidebar-header">
          <h2>Admin Portal</h2>
          <button onClick={() => toggleSidebar()}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="admin-nav">
          {navItems.map((item, index) => (
            <Link 
              key={index}
              to={item.path} 
              className="admin-nav-link"
              style={{
                fontWeight: location.pathname === item.path ? 'bold' : 'normal',
                backgroundColor: location.pathname === item.path ? '#f0f0f0' : 'transparent'
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && item.label}
            </Link>
          ))}
        </nav>
        {sidebarOpen && (
          <div style={{ padding: '10px', fontSize: '12px', color: '#666' }}>
            <p>Recent pages:</p>
            {lastVisited.slice().reverse().map((path, idx) => (
              <div key={idx}>{path}</div>
            ))}
          </div>
        )}
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div className="admin-header-content">
            <h1>Pizza Management System</h1>
            <div className="admin-user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
              <button
                onClick={() => {
                  console.log('Logout clicked');
                  handleLogout();
                }} 
                className="logout-btn"
              >
                Logout
              </button>
            </div>
          </div>
          {activeRoute && (
            <div style={{ padding: '10px', backgroundColor: '#f5f5f5' }}>
              Current: {activeRoute.label}
            </div>
          )}
        </header>
        <main className="admin-content">
          <Outlet context={{ sidebarOpen, user }} />
        </main>
      </div>
    </div>
  );
};