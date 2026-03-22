import { Card } from '@/components/ui/Card';
import { Users, Activity, HeartPulse } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="dashboard-container animate-fade-in">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <Card>
          <div className="flex-between">
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Total Patients</p>
              <h3 style={{ fontSize: '2rem', margin: '0.5rem 0', color: 'var(--text-main)' }}>1,284</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--success)' }}>+12.5% from last month</p>
            </div>
            <div style={{ padding: '1rem', background: 'var(--primary-light)', borderRadius: 'var(--radius-full)' }}>
              <Users size={28} color="var(--primary)" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex-between">
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Recent Admissions</p>
              <h3 style={{ fontSize: '2rem', margin: '0.5rem 0', color: 'var(--text-main)' }}>42</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--success)' }}>+4.2% from last week</p>
            </div>
            <div style={{ padding: '1rem', background: 'var(--secondary-light)', borderRadius: 'var(--radius-full)' }}>
              <Activity size={28} color="var(--secondary)" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex-between">
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Critical Cases</p>
              <h3 style={{ fontSize: '2rem', margin: '0.5rem 0', color: 'var(--text-main)' }}>12</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--danger)' }}>Requires immediate attention</p>
            </div>
            <div style={{ padding: '1rem', background: '#FEF2F2', borderRadius: 'var(--radius-full)' }}>
              <HeartPulse size={28} color="var(--danger)" />
            </div>
          </div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <Card title="Activity Overview" description="Patient admission and discharge trends">
          <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-hover)', borderRadius: 'var(--radius-md)' }}>
            <p className="text-muted">Chart placeholder (Analytics to follow)</p>
          </div>
        </Card>
        
        <Card title="Recent Updates" description="Latest patient status changes">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: i !== 4 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-full)', background: 'var(--surface-hover)', flexShrink: 0 }}></div>
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.875rem' }}>Patient Status Updated</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
