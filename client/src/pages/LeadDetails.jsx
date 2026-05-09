import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Building2, 
  Mail, 
  Phone, 
  Tag, 
  Send,
  MessageSquare,
  Clock
} from 'lucide-react';

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteContent, setNoteContent] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);

  useEffect(() => {
    fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const res = await api.get(`/leads/${id}`);
      setLead(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 404) navigate('/leads');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    
    setSubmittingNote(true);
    try {
      const res = await api.post(`/leads/${id}/notes`, { content: noteContent });
      setLead({
        ...lead,
        notes: [res.data, ...lead.notes]
      });
      setNoteContent('');
    } catch (err) {
      console.error(err);
      alert('Failed to add note');
    } finally {
      setSubmittingNote(false);
    }
  };

  if (loading) return <div style={{ padding: '100px', textAlign: 'center' }}>Loading details...</div>;
  if (!lead) return null;

  return (
    <div className="animate-fade-in">
      <Link to="/leads" className="btn btn-ghost" style={{ marginBottom: '24px' }}>
        <ArrowLeft size={18} /> Back to Leads
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Main Info */}
          <div className="glass" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>{lead.name}</h1>
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <span className={`status-badge ${getStatusClass(lead.status)}`}>{lead.status}</span>
                  <span className="status-badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>{lead.source}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Estimated Value</p>
                <h2 style={{ color: 'var(--primary)', fontSize: '2rem' }}>${lead.deal_value?.toLocaleString()}</h2>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Building2 size={20} color="var(--text-muted)" />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Company</p>
                    <p style={{ fontWeight: '500' }}>{lead.company}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Mail size={20} color="var(--text-muted)" />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email Address</p>
                    <p style={{ fontWeight: '500' }}>{lead.email}</p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Phone size={20} color="var(--text-muted)" />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Phone Number</p>
                    <p style={{ fontWeight: '500' }}>{lead.phone || 'N/A'}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <User size={20} color="var(--text-muted)" />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Assigned Salesperson</p>
                    <p style={{ fontWeight: '500' }}>{lead.salesperson}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline / Notes */}
          <div className="glass" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={20} /> Interaction Timeline
            </h3>

            <form onSubmit={handleAddNote} style={{ marginBottom: '32px' }}>
              <div className="input-group" style={{ marginBottom: '12px' }}>
                <textarea 
                  placeholder="Add a progress update or meeting note..." 
                  rows="3"
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  style={{ resize: 'none' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary" disabled={submittingNote || !noteContent.trim()}>
                  <Send size={16} /> Add Update
                </button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {lead.notes?.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No updates yet.</p>
              ) : (
                lead.notes?.map((note) => (
                  <div key={note.id} style={{ 
                    padding: '20px', 
                    background: 'rgba(255,255,255,0.03)', 
                    borderRadius: '12px',
                    borderLeft: '4px solid var(--primary)'
                  }}>
                    <p style={{ marginBottom: '12px', lineHeight: '1.5' }}>{note.content}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <User size={12} /> {note.created_by}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} /> {new Date(note.created_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass" style={{ padding: '24px' }}>
            <h4 style={{ marginBottom: '16px' }}>Lead Metadata</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Created Date</span>
                <span>{new Date(lead.created_at).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Last Updated</span>
                <span>{new Date(lead.updated_at).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Lead ID</span>
                <span>#{lead.id}</span>
              </div>
            </div>
          </div>
          
          <div className="glass" style={{ padding: '24px', background: 'rgba(99, 102, 241, 0.1)' }}>
            <h4 style={{ marginBottom: '12px' }}>Sales Tip</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              Leads contacted within 5 minutes of inquiry are 21x more likely to qualify. 
              {lead.status === 'New' ? ' Reach out today!' : ' Keep up the momentum!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const getStatusClass = (status) => {
  const s = status.toLowerCase();
  if (s === 'new') return 'status-new';
  if (s === 'contacted') return 'status-contacted';
  if (s === 'qualified') return 'status-qualified';
  if (s === 'proposal sent') return 'status-proposal';
  if (s === 'won') return 'status-won';
  if (s === 'lost') return 'status-lost';
  return '';
};

export default LeadDetails;
