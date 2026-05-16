import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import Sidebar from '../components/Admin/Sidebar';
import Navbar from '../components/Admin/Navbar';
import SummaryCard from '../components/Admin/SummaryCard';
import ActivityList from '../components/Admin/ActivityList';
import Chart from '../components/Admin/Chart';
import { Users, UserSquare2, FileText, CheckCircle2 } from 'lucide-react';

const AdminDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [data, setData] = useState({
    stats: { totalStudents: 0, totalFaculty: 0, activeExams: 0, completedExams: 0 },
    activities: [],
    trends: [],
    passFail: { pass: 0, fail: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check initial mode
    const isDark = document.body.classList.contains('dark');
    setIsDarkMode(isDark);
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const { data: json } = await api.get('/admin/stats');
      if (json.stats) {
        setData(json);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleDarkMode = () => {
    document.body.classList.toggle('dark');
    setIsDarkMode(!isDarkMode);
  };


  return (
    <div className="admin-layout">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <main className={`admin-main ${collapsed ? 'sidebar-collapsed' : 'with-sidebar'}`}>
        <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
        
        <div className="admin-content fade-in">
          <header className="page-header" style={{ marginBottom: '2rem' }}>
            <h1 className="section-title" style={{ fontSize: '1.75rem' }}>Welcome Back, Admin</h1>
            <p style={{ color: 'var(--text-muted)' }}>Here's what's happening in your portal today.</p>
          </header>

          {loading ? (
            <div className="flex items-center justify-center p-20">
              <div className="animate-pulse text-muted">Gathering latest intelligence...</div>
            </div>
          ) : (
            <>
              <div className="stats-grid">
                <SummaryCard 
                  title="Total Students" 
                  value={data.stats.totalStudents.toLocaleString()} 
                  icon={Users} 
                  trend="up" 
                  trendValue="+0%" 
                  color="blue" 
                />
                <SummaryCard 
                  title="Total Faculty" 
                  value={data.stats.totalFaculty.toLocaleString()} 
                  icon={UserSquare2} 
                  trend="up" 
                  trendValue="+0%" 
                  color="purple" 
                />
                <SummaryCard 
                  title="Active Exams" 
                  value={data.stats.activeExams.toString()} 
                  icon={FileText} 
                  color="orange" 
                />
                <SummaryCard 
                  title="Completed Exams" 
                  value={data.stats.completedExams.toLocaleString()} 
                  icon={CheckCircle2} 
                  trend="up" 
                  trendValue="+0%" 
                  color="green" 
                />
              </div>

              <div className="dashboard-grid">
                <div className="grid-left">
                  <Chart title="Exam Participation Trends (Weekly)" type="bar" data={data.trends} />
                  <div style={{ height: '1.5rem' }}></div>
                  <Chart title="Pass vs Fail Ratio" type="donut" data={data.passFail} />
                </div>
                <div className="grid-right">
                  <ActivityList activities={data.activities} />
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
