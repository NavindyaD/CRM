import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Edit2, 
  Trash2,
  ExternalLink
} from 'lucide-react';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [salespersonFilter, setSalespersonFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLead, setCurrentLead] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, [statusFilter, sourceFilter, salespersonFilter]);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await api.get('/leads', {
        params: {
          search: search,
          status: statusFilter,
          source: sourceFilter,
          salesperson: salespersonFilter
        }
      });
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchLeads();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await api.delete(`/leads/${id}`);
        setLeads(leads.filter(l => l.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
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

  return (
    <div className="animate-fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Leads Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage and track your sales opportunities</p>
        </div>
        <button onClick={() => { setCurrentLead(null); setIsModalOpen(true); }} className="btn btn-primary">
          <Plus size={20} />
          <span>Add New Lead</span>
        </button>
      </header>

      <div className="glass" style={{ padding: '20px', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', gap: '8px', minWidth: '300px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search leads, company or email..." 
              style={{ paddingLeft: '40px', marginBottom: 0 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-ghost">Search</button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <select 
              style={{ marginBottom: 0, width: '150px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

          <select 
            style={{ marginBottom: 0, width: '150px' }}
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
          >
            <option value="">All Sources</option>
            <option value="Website">Website</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Referral">Referral</option>
            <option value="Cold Email">Cold Email</option>
            <option value="Event">Event</option>
          </select>

          <input 
            type="text" 
            placeholder="Salesperson..." 
            style={{ marginBottom: 0, width: '150px', padding: '8px 12px' }}
            value={salespersonFilter}
            onChange={(e) => setSalespersonFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="glass leads-table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading leads...</div>
        ) : leads.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No leads found.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Lead Name</th>
                <th>Company</th>
                <th>Source</th>
                <th>Value</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <div style={{ fontWeight: '600' }}>{lead.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{lead.email}</div>
                  </td>
                  <td>{lead.company}</td>
                  <td>{lead.source}</td>
                  <td style={{ fontWeight: '600' }}>${lead.deal_value?.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td>{lead.salesperson}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <Link to={`/leads/${lead.id}`} className="btn btn-ghost" style={{ padding: '8px' }} title="View Details">
                        <Eye size={18} />
                      </Link>
                      <button 
                        onClick={() => { setCurrentLead(lead); setIsModalOpen(true); }} 
                        className="btn btn-ghost" 
                        style={{ padding: '8px' }} 
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(lead.id)} 
                        className="btn btn-ghost" 
                        style={{ padding: '8px', color: 'var(--danger)' }} 
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <LeadModal 
          lead={currentLead} 
          onClose={() => setIsModalOpen(false)} 
          onSave={() => { setIsModalOpen(false); fetchLeads(); }} 
        />
      )}
    </div>
  );
};

const LeadModal = ({ lead, onClose, onSave }) => {
  const [formData, setFormData] = useState(lead || {
    name: '',
    company: '',
    email: '',
    phone: '',
    source: 'Website',
    salesperson: 'Admin User',
    status: 'New',
    deal_value: 0
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (lead?.id) {
        await api.put(`/leads/${lead.id}`, formData);
      } else {
        await api.post('/leads', formData);
      }
      onSave();
    } catch (err) {
      console.error(err);
      alert('Error saving lead');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-fade-in">
        <h2 style={{ marginBottom: '24px' }}>{lead ? 'Edit Lead' : 'Create New Lead'}</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-group">
              <label>Lead Name</label>
              <input 
                type="text" 
                required 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
              />
            </div>
            <div className="input-group">
              <label>Company</label>
              <input 
                type="text" 
                required 
                value={formData.company} 
                onChange={(e) => setFormData({...formData, company: e.target.value})} 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-group">
              <label>Email</label>
              <input 
                type="email" 
                required 
                value={formData.email} 
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
              />
            </div>
            <div className="input-group">
              <label>Phone</label>
              <input 
                type="text" 
                value={formData.phone} 
                onChange={(e) => setFormData({...formData, phone: e.target.value})} 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-group">
              <label>Lead Source</label>
              <select value={formData.source} onChange={(e) => setFormData({...formData, source: e.target.value})}>
                <option value="Website">Website</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Referral">Referral</option>
                <option value="Cold Email">Cold Email</option>
                <option value="Event">Event</option>
              </select>
            </div>
            <div className="input-group">
              <label>Assigned Salesperson</label>
              <input 
                type="text" 
                value={formData.salesperson} 
                onChange={(e) => setFormData({...formData, salesperson: e.target.value})} 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-group">
              <label>Status</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Proposal Sent">Proposal Sent</option>
                <option value="Won">Won</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
            <div className="input-group">
              <label>Deal Value ($)</label>
              <input 
                type="number" 
                value={formData.deal_value} 
                onChange={(e) => setFormData({...formData, deal_value: parseFloat(e.target.value)})} 
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Lead'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Leads;
