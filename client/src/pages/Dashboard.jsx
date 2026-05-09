import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { 
  Users, 
  Target, 
  CheckCircle, 
  XCircle, 
  DollarSign, 
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard');
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>Loading...</div>;

  const chartData = [
    { name: 'New', value: stats.newLeads, color: '#818cf8' },
    { name: 'Qualified', value: stats.qualifiedLeads, color: '#34d399' },
    { name: 'Won', value: stats.wonLeads, color: '#10b981' },
    { name: 'Lost', value: stats.lostLeads, color: '#f87171' },
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Sales Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Overview of your sales pipeline and performance</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-label">Total Leads</div>
          <div className="stat-value">{stats.totalLeads}</div>
          <Users size={24} color="var(--primary)" style={{ position: 'absolute', top: '24px', right: '24px' }} />
        </div>
        <div className="stat-card glass">
          <div className="stat-label">Qualified Leads</div>
          <div className="stat-value">{stats.qualifiedLeads}</div>
          <Target size={24} color="var(--success)" style={{ position: 'absolute', top: '24px', right: '24px' }} />
        </div>
        <div className="stat-card glass">
          <div className="stat-label">Total Pipeline Value</div>
          <div className="stat-value">${stats.totalDealValue?.toLocaleString()}</div>
          <DollarSign size={24} color="var(--warning)" style={{ position: 'absolute', top: '24px', right: '24px' }} />
        </div>
        <div className="stat-card glass">
          <div className="stat-label">Won Revenue</div>
          <div className="stat-value">${stats.wonDealValue?.toLocaleString()}</div>
          <TrendingUp size={24} color="var(--primary)" style={{ position: 'absolute', top: '24px', right: '24px' }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', minHeight: '400px' }}>
        <div className="glass" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={20} /> Pipeline Distribution
          </h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'white' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '24px' }}>Lead Status Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {chartData.map((item) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }}></div>
                <div style={{ flex: 1 }}>{item.name}</div>
                <div style={{ fontWeight: '600' }}>{item.value}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', width: '40px', textAlign: 'right' }}>
                  {stats.totalLeads > 0 ? Math.round((item.value / stats.totalLeads) * 100) : 0}%
                </div>
              </div>
            ))}
            <div style={{ marginTop: '24px', padding: '16px', background: 'var(--glass)', borderRadius: '12px' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Conversion Rate</p>
              <h4 style={{ fontSize: '1.5rem', marginTop: '4px' }}>
                {stats.totalLeads > 0 ? ((stats.wonLeads / stats.totalLeads) * 100).toFixed(1) : 0}%
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
