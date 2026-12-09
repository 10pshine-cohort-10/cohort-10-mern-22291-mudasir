import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Shield } from 'lucide-react';
import '../App.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
            <ArrowLeft size={16} /> Back
          </button>
          <h1 style={{ fontSize: '24px', fontWeight: '600' }}>User Profile</h1>
        </div>
        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>

      <div style={{ backgroundColor: 'var(--surface-color)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ backgroundColor: 'var(--bg-color)', padding: '24px', borderRadius: '50%', marginBottom: '24px' }}>
          <User size={64} color="var(--primary-color)" />
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Account Details</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Manage your account information here.</p>

        <div style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)' }}>
            <Mail size={20} color="var(--text-secondary)" />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase' }}>Email Address</p>
              <p style={{ fontWeight: '500' }}>{user?.email}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)' }}>
            <Shield size={20} color="var(--text-secondary)" />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase' }}>Account Status</p>
              <p style={{ fontWeight: '500', color: 'var(--primary-color)' }}>Active / Verified</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}