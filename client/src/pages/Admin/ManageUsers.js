import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Users, UserPlus, Search, Mail, Shield, Trash2, Edit } from 'lucide-react';
import api from '../../utils/api';

const ManageUsers = ({ role }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [role]);

  const fetchUsers = async () => {
    try {
      // Assuming we have an endpoint for this, or we can filter in the backend
      const { data } = await api.get(`/auth/users?role=${role}`);
      setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const st = {
    wrap: { padding: '2rem', animation: 'fadeIn 0.4s ease-out' },
    hdr: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
    title: { fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' },
    actions: { display: 'flex', gap: '1rem' },
    search: { 
      background: 'var(--bg-card)', 
      border: '1px solid var(--border)', 
      borderRadius: '10px', 
      padding: '0.5rem 1rem', 
      display: 'flex', 
      alignItems: 'center', 
      gap: '0.5rem',
      width: '300px'
    },
    input: { background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '100%' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
    card: { 
      background: 'var(--bg-card)', 
      border: '1px solid var(--border)', 
      borderRadius: '16px', 
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      transition: 'transform 0.2s, box-shadow 0.2s',
      boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
    },
    avatar: { width: 48, height: 48, borderRadius: '50%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' },
    uInfo: { display: 'flex', alignItems: 'center', gap: '1rem' },
    uDetails: { display: 'flex', flexDirection: 'column' },
    uName: { fontWeight: 600, fontSize: '1rem' },
    uEmail: { fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' },
    stats: { display: 'flex', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' },
    stat: { flex: 1, textAlign: 'center' },
    statVal: { fontWeight: 700, fontSize: '1rem' },
    statLbl: { fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }
  };

  return (
    <div style={st.wrap}>
      <header style={st.hdr}>
        <div style={st.title}>
          {role === 'student' ? <Users size={28} className="text-blue" /> : <Shield size={28} className="text-purple" />}
          <span>Manage {role === 'student' ? 'Students' : 'Faculty'}</span>
        </div>
        <div style={st.actions}>
          <div style={st.search}>
            <Search size={18} className="text-muted" />
            <input 
              style={st.input} 
              placeholder={`Search ${role}s...`} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="primary-btn" style={{ borderRadius: '10px', height: '40px', padding: '0 1.25rem' }}>
            <UserPlus size={18} />
            <span>Add {role === 'student' ? 'Student' : 'Faculty'}</span>
          </button>
        </div>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>Loading records...</div>
      ) : filteredUsers.length === 0 ? (
        <div style={{ background: 'var(--bg-card)', border: '1px dashed var(--border)', borderRadius: 20, padding: '4rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>No {role}s found matching your search.</p>
        </div>
      ) : (
        <div style={st.grid}>
          {filteredUsers.map(u => (
            <div key={u._id} style={st.card} className="exam-card-lift">
              <div style={st.uInfo}>
                <div style={st.avatar}>{u.name.charAt(0)}</div>
                <div style={st.uDetails}>
                  <div style={st.uName}>{u.name}</div>
                  <div style={st.uEmail}><Mail size={12} /> {u.email}</div>
                </div>
              </div>
              <div style={st.stats}>
                <div style={st.stat}>
                  <div style={st.statVal}>{u.role === 'student' ? '12' : '4'}</div>
                  <div style={st.statLbl}>{role === 'student' ? 'Exams Taken' : 'Exams Created'}</div>
                </div>
                <div style={st.stat}>
                  <div style={{ ...st.statVal, color: 'var(--success)' }}>{role === 'student' ? '86%' : '9.2'}</div>
                  <div style={st.statLbl}>{role === 'student' ? 'Avg Score' : 'Rating'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: 'auto' }}>
                <button className="nav-icon-btn" title="Edit"><Edit size={16} /></button>
                <button className="nav-icon-btn" title="Delete" style={{ color: 'var(--danger)' }}><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
