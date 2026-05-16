import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../../components/Admin/Sidebar';
import Navbar from '../../components/Admin/Navbar';
import { 
  Activity, 
  User, 
  Clock, 
  AlertTriangle, 
  Shield, 
  CheckCircle,
  Eye,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';

const LiveMonitor = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState('');
  const [loading, setLoading] = useState(true);
  const ws = useRef(null);

  useEffect(() => {
    fetchExams();
    return () => {
      if (ws.current) ws.current.close();
    };
  }, []);

  const fetchExams = async () => {
    try {
      const res = await fetch('/api/exam/available', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      setExams(data.exams || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const subscribeToExam = (examId) => {
    if (ws.current) ws.current.close();
    
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socket = new WebSocket(`${protocol}//${window.location.host}/ws/proctor`);
    ws.current = socket;

    socket.onopen = () => {
      socket.send(JSON.stringify({ type: 'auth', token: localStorage.getItem('token') }));
      socket.send(JSON.stringify({ type: 'teacher:monitor', examId }));
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'monitoring:init') {
        setSessions(data.sessions.map(s => ({
          ...s,
          timeLeft: s.duration * 60, // estimate
          answeredCount: 0,
          totalQuestions: 0,
          isFlagged: s.totalViolations > 0
        })));
      } else if (data.type === 'monitoring:progress') {
        setSessions(prev => prev.map(s => 
          s._id === data.sessionId 
            ? { ...s, timeLeft: data.timeLeft, answeredCount: data.answeredCount, totalQuestions: data.totalQuestions }
            : s
        ));
      } else if (data.type === 'violation:live') {
        setSessions(prev => prev.map(s => 
          s._id === data.sessionId 
            ? { ...s, totalViolations: data.totalViolations, isFlagged: true }
            : s
        ));
      } else if (data.type === 'status:update' && data.status === 'submitted') {
        setSessions(prev => prev.filter(s => s._id !== data.sessionId));
      }
    };
  };

  const handleExamChange = (e) => {
    const id = e.target.value;
    setSelectedExam(id);
    if (id) subscribeToExam(id);
  };

  return (
    <div className="admin-layout">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <main className={`admin-main ${collapsed ? 'sidebar-collapsed' : 'with-sidebar'}`}>
        <Navbar />
        
        <div className="admin-content fade-in">
          <header className="page-header">
            <div className="header-title">
              <h1 className="section-title">Live Exam Monitoring</h1>
              <p className="section-subtitle">Real-time status of students currently taking exams.</p>
            </div>
            
            <div className="header-actions">
              <div className="select-wrapper">
                <Filter size={18} className="select-icon" />
                <select 
                  className="admin-select" 
                  value={selectedExam} 
                  onChange={handleExamChange}
                >
                  <option value="">Select an Exam to Monitor</option>
                  {exams.map(exam => (
                    <option key={exam._id} value={exam._id}>{exam.title}</option>
                  ))}
                </select>
              </div>
            </div>
          </header>

          {!selectedExam ? (
            <div className="empty-state">
              <Shield size={64} className="empty-icon" />
              <h3>No Exam Selected</h3>
              <p>Select an active exam from the dropdown above to start live monitoring.</p>
            </div>
          ) : (
            <div className="monitor-grid">
              {sessions.length === 0 ? (
                <div className="empty-state">
                  <Activity size={64} className="empty-icon animate-pulse" />
                  <h3>Waiting for students...</h3>
                  <p>No active sessions found for this exam yet.</p>
                </div>
              ) : (
                sessions.map(session => (
                  <div key={session._id} className={`monitor-card ${session.isFlagged ? 'flagged' : ''}`}>
                    <div className="card-header">
                      <div className="user-info">
                        <div className="avatar-small">
                          {session.userId.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="student-name">{session.userId.name}</h4>
                          <span className="student-email">{session.userId.email}</span>
                        </div>
                      </div>
                      <div className={`status-badge ${session.isFlagged ? 'danger' : 'success'}`}>
                        {session.isFlagged ? 'FLAGGED' : 'ACTIVE'}
                      </div>
                    </div>

                    <div className="card-body">
                      <div className="progress-section">
                        <div className="progress-labels">
                          <span>Exam Progress</span>
                          <span>{session.answeredCount} / {session.totalQuestions || '?'} Questions</span>
                        </div>
                        <div className="progress-bar-bg">
                          <div 
                            className="progress-bar-fill" 
                            style={{ width: `${(session.answeredCount / (session.totalQuestions || 1)) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="stats-row">
                        <div className="stat-item">
                          <Clock size={16} />
                          <span>{Math.floor(session.timeLeft / 60)}m {session.timeLeft % 60}s left</span>
                        </div>
                        <div className="stat-item">
                          <AlertTriangle size={16} />
                          <span>{session.totalViolations} Violations</span>
                        </div>
                      </div>
                    </div>

                    <div className="card-footer">
                      <button className="btn-icon">
                        <Eye size={18} />
                      </button>
                      <button className="btn-outline danger sm">Terminate</button>
                      <button className="btn-outline warn sm">Warn</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default LiveMonitor;
