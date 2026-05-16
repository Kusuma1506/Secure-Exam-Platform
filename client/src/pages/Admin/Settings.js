import React, { useState } from 'react';
import { Settings as SettingsIcon, Shield, Bell, Database, Globe, Lock, Save, RefreshCw } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState({
    portalName: 'Secure Online Examination Portal',
    portalUrl: 'https://exam.secureportal.com',
    maintenanceMode: false,
    allowRegistration: true,
    require2FAForAdmin: true,
    maxConcurrentSessions: 1,
    autoBackup: true,
    backupInterval: 'daily',
    retentionDays: 30,
    notifyOnCheating: true,
    notifyOnSystemAlert: true,
    emailAlerts: true
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Settings saved successfully!');
    }, 1000);
  };

  const st = {
    wrap: { padding: '2rem', animation: 'fadeIn 0.4s ease-out' },
    hdr: { marginBottom: '2rem' },
    title: { fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' },
    layout: { display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2rem' },
    sidebar: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    tabBtn: (active) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.85rem 1.25rem',
      borderRadius: '12px',
      border: 'none',
      background: active ? 'var(--accent)' : 'transparent',
      color: active ? 'white' : 'var(--text-muted)',
      fontWeight: 600,
      cursor: 'pointer',
      textAlign: 'left',
      transition: 'all 0.2s'
    }),
    content: { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' },
    section: { marginBottom: '2.5rem' },
    secTitle: { fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' },
    field: { marginBottom: '1.5rem' },
    label: { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem' },
    input: { width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' },
    toggleWrap: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-elevated)', padding: '1rem', borderRadius: '12px', marginBottom: '1rem' },
    toggleLabel: { fontSize: '0.9rem', fontWeight: 600 },
    toggleDesc: { fontSize: '0.75rem', color: 'var(--text-muted)' },
    footer: { display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '1rem' }
  };

  const renderGeneral = () => (
    <div className="fade-in">
      <div style={st.section}>
        <h3 style={st.secTitle}><Globe size={18} /> Basic Information</h3>
        <div style={st.field}>
          <label style={st.label}>Portal Name</label>
          <input 
            style={st.input} 
            value={settings.portalName} 
            onChange={e => setSettings({...settings, portalName: e.target.value})} 
          />
        </div>
        <div style={st.field}>
          <label style={st.label}>Portal URL</label>
          <input 
            style={st.input} 
            value={settings.portalUrl} 
            onChange={e => setSettings({...settings, portalUrl: e.target.value})} 
          />
        </div>
      </div>
      <div style={st.section}>
        <h3 style={st.secTitle}><Shield size={18} /> System Status</h3>
        <div style={st.toggleWrap}>
          <div>
            <div style={st.toggleLabel}>Maintenance Mode</div>
            <div style={st.toggleDesc}>When enabled, only admins can access the portal.</div>
          </div>
          <input 
            type="checkbox" 
            checked={settings.maintenanceMode} 
            onChange={e => setSettings({...settings, maintenanceMode: e.target.checked})} 
          />
        </div>
        <div style={st.toggleWrap}>
          <div>
            <div style={st.toggleLabel}>Open Registration</div>
            <div style={st.toggleDesc}>Allow new students to register themselves.</div>
          </div>
          <input 
            type="checkbox" 
            checked={settings.allowRegistration} 
            onChange={e => setSettings({...settings, allowRegistration: e.target.checked})} 
          />
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="fade-in">
      <div style={st.section}>
        <h3 style={st.secTitle}><Lock size={18} /> Security Policies</h3>
        <div style={st.toggleWrap}>
          <div>
            <div style={st.toggleLabel}>Enforce 2FA for Admin</div>
            <div style={st.toggleDesc}>All administrative accounts must use Two-Factor Authentication.</div>
          </div>
          <input 
            type="checkbox" 
            checked={settings.require2FAForAdmin} 
            onChange={e => setSettings({...settings, require2FAForAdmin: e.target.checked})} 
          />
        </div>
        <div style={st.field}>
          <label style={st.label}>Max Concurrent Sessions</label>
          <input 
            type="number" 
            style={st.input} 
            value={settings.maxConcurrentSessions} 
            onChange={e => setSettings({...settings, maxConcurrentSessions: +e.target.value})} 
            min={1} 
            max={5}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div style={st.wrap}>
      <header style={st.hdr}>
        <h1 style={st.title}><SettingsIcon size={28} className="text-muted" /> Portal Settings</h1>
      </header>
      
      <div style={st.layout}>
        <div style={st.sidebar}>
          <button style={st.tabBtn(activeTab === 'general')} onClick={() => setActiveTab('general')}>
            <Globe size={18} /> General
          </button>
          <button style={st.tabBtn(activeTab === 'security')} onClick={() => setActiveTab('security')}>
            <Lock size={18} /> Security
          </button>
          <button style={st.tabBtn(activeTab === 'notifications')} onClick={() => setActiveTab('notifications')}>
            <Bell size={18} /> Notifications
          </button>
          <button style={st.tabBtn(activeTab === 'backup')} onClick={() => setActiveTab('backup')}>
            <Database size={18} /> Backup & Storage
          </button>
        </div>

        <div style={st.content}>
          {activeTab === 'general' && renderGeneral()}
          {activeTab === 'security' && renderSecurity()}
          {['notifications', 'backup'].includes(activeTab) && (
            <div className="fade-in" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              <RefreshCw size={40} className="animate-spin" style={{ marginBottom: '1rem' }} />
              <p>Section configuration options are still being finalized.</p>
            </div>
          )}

          <div style={st.footer}>
            <button 
              className="primary-btn" 
              style={{ padding: '0.75rem 2rem', borderRadius: '12px' }}
              onClick={handleSave}
              disabled={saving}
            >
              <Save size={18} />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
