import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  FileText, 
  BarChart3, 
  Settings, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  LogOut,
  PieChart
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, to, collapsed }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
    style={{ textDecoration: 'none' }}
  >
    <Icon size={20} className="sidebar-icon" />
    {!collapsed && <span className="sidebar-label">{label}</span>}
    {collapsed && (
      <div className="sidebar-tooltip">
        {label}
      </div>
    )}
  </NavLink>
);

const Sidebar = ({ collapsed, setCollapsed }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/admin/dashboard' },
    { icon: ShieldCheck, label: 'Live Monitoring', to: '/admin/monitor' },
    { icon: FileText, label: 'Exams', to: '/admin/exams' },
    { icon: Users, label: 'Manage Students', to: '/admin/students' },
    { icon: UserSquare2, label: 'Manage Faculty', to: '/admin/faculty' },
    { icon: BarChart3, label: 'Results', to: '/admin/results' },
    { icon: PieChart, label: 'System Audit', to: '/admin/audit' },
    { icon: Settings, label: 'Settings', to: '/admin/settings' },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-container">
        {/* Logo Section */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <ShieldCheck className="logo-icon" size={20} />
          </div>
          {!collapsed && (
            <span className="sidebar-title">
              SecureExam
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <SidebarItem 
              key={item.to} 
              {...item} 
              collapsed={collapsed} 
            />
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="sidebar-action-btn"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            {!collapsed && <span className="action-label">Collapse</span>}
          </button>
          
          <button className="sidebar-action-btn logout">
            <LogOut size={20} />
            {!collapsed && <span className="action-label">Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
