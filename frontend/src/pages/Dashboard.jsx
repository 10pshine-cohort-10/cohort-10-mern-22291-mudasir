import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { LogOut, Plus, FileText, Trash2, Search, User } from 'lucide-react'; // Added User icon back
import toast from 'react-hot-toast';
import '../App.css';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState(''); 

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axiosClient.get('/notes');
      setNotes(res.data.data);
    } catch (err) {
      console.error('Failed to fetch notes', err);
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!noteToDelete) return;
    try {
      await axiosClient.delete(`/notes/${noteToDelete}`);
      setNotes(notes.filter((note) => note.id !== noteToDelete));
      toast.success('Note deleted successfully');
    } catch (err) {
      toast.error('Failed to delete note');
    } finally {
      setNoteToDelete(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getPreview = (html) => {
    if (!html) return 'No content';
    return html
      .replace(/<[^>]+>/g, ' ') 
      .replace(/&nbsp;/g, ' ')  
      .replace(/&amp;/g, '&')   
      .replace(/&lt;/g, '<')    
      .replace(/&gt;/g, '>')    
      .trim();                  
  };

  // Filter notes by Title OR Content
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    getPreview(note.content).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      
      {/* Modern Header */}
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px', 
        padding: '20px 24px', 
        backgroundColor: 'var(--surface-color)', 
        borderRadius: 'var(--radius-lg)', 
        border: '1px solid var(--border-color)',
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
      }}>
        
        {/* Left Side: Title and User Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          {/* User Avatar Circle */}
          <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '50%', 
            backgroundColor: '#eff6ff', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            border: '1px solid #bfdbfe'
          }}>
            <User size={24} color="var(--primary-color)" />
          </div>

          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '600', margin: 0, color: 'var(--text-primary)' }}>My Notes</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>{user?.email}</p>
          </div>
        </div>

        {/* Right Side: Buttons */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Link to="/profile" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            Profile
          </Link>
          <button onClick={handleLogout} className="btn btn-danger">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      {/* Toolbar (Search and New Note) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '20px' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            className="input-field"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
        </div>
        <Link to="/notes/new" className="btn btn-primary" style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>
          <Plus size={16} /> New Note
        </Link>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ backgroundColor: 'var(--surface-color)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', height: '150px', opacity: 0.5 }}>
               <div style={{ backgroundColor: '#e2e8f0', height: '20px', width: '50%', marginBottom: '15px', borderRadius: '4px' }}></div>
               <div style={{ backgroundColor: '#e2e8f0', height: '12px', width: '100%', marginBottom: '8px', borderRadius: '4px' }}></div>
               <div style={{ backgroundColor: '#e2e8f0', height: '12px', width: '80%', borderRadius: '4px' }}></div>
            </div>
          ))}
        </div>
      ) : filteredNotes.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: 'var(--surface-color)', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            {notes.length === 0 ? "You don't have any notes yet. Click 'New Note' to get started." : `No notes found matching "${searchQuery}"`}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {filteredNotes.map((note) => (
            <Link to={`/notes/${note.id}`} key={note.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ backgroundColor: 'var(--surface-color)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s, box-shadow 0.2s' }}>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <FileText size={18} color="var(--primary-color)" />
                  <h3 style={{ fontSize: '16px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{note.title}</h3>
                </div>
                
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {getPreview(note.content)}
                </p>
                
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
                  <button onClick={(e) => { e.preventDefault(); setNoteToDelete(note.id); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-color)', padding: '4px' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {noteToDelete && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'var(--surface-color)', padding: '24px', borderRadius: 'var(--radius-lg)', width: '90%', maxWidth: '400px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Delete Note</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>Are you sure you want to delete this note? This action cannot be undone.</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button onClick={() => setNoteToDelete(null)} className="btn btn-secondary">Cancel</button>
              <button onClick={confirmDelete} className="btn btn-danger">Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}