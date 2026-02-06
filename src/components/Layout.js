import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showSubMenu, setShowSubMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Tableau de bord', icon: '📊' },
    { path: '/employees', label: 'Employés', icon: '👥' },
    { path: '/conges', label: 'Congés', icon: '🏖️' },
    { path: '/documents', label: 'Documents', icon: '📁' },
    { path: '/add', label: 'Nouveau', icon: '➕', submenu: [
      { path: '/add', label: 'Ajouter employé' },
      { path: '/conges/new', label: 'Demande congè' },
    ]},
    { path: '/reports', label: 'Rapports', icon: '📈' },
    { path: '/about', label: 'À propos', icon: 'ℹ️' },
  ];

  if (!user) return <>{children}</>;

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">📁 ArchivePro</Link>
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setShowMobileMenu(!showMobileMenu)}>
          ☰
        </button>
        
        <div className={`navbar-menu ${showMobileMenu ? 'active' : ''}`}>
          <div className="navbar-nav">
            {navItems.map(item => (
              <div key={item.path} className="nav-item">
                <Link 
                  to={item.path} 
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => { if (!item.submenu) setShowMobileMenu(false); }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                </Link>
                {item.submenu && (
                  <div className="nav-submenu">
                    {item.submenu.map(sub => (
                      <Link 
                        key={sub.path} 
                        to={sub.path}
                        onClick={() => setShowMobileMenu(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="navbar-actions">
            <button className="theme-toggle" onClick={toggleTheme} title="Changer le thème">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            
            <div className="user-menu-container">
              <button className="user-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                👤 {user.username}
              </button>
              {showUserMenu && (
                <div className="user-dropdown">
                  <button onClick={handleLogout}>Déconnexion</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
