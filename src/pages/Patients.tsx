import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { usePatientStore } from '@/store/patientStore';
import type { Patient } from '@/store/patientStore';
import { Search, LayoutGrid, List } from 'lucide-react';
import './Patients.css';

const mockPatients: Patient[] = [
  { id: '1', name: 'John Doe', age: 45, condition: 'Post-op recovery', status: 'Recovering', lastVisit: '2026-03-20', avatarUrl: '' },
  { id: '2', name: 'Jane Smith', age: 32, condition: 'Asthma exacerbation', status: 'Stable', lastVisit: '2026-03-21', avatarUrl: '' },
  { id: '3', name: 'Robert Johnson', age: 68, condition: 'Cardiac arrest', status: 'Critical', lastVisit: '2026-03-22', avatarUrl: '' },
  { id: '4', name: 'Emily Davis', age: 29, condition: 'Appendicitis', status: 'Recovering', lastVisit: '2026-03-23', avatarUrl: '' },
  { id: '5', name: 'Michael Wilson', age: 51, condition: 'Diabetes management', status: 'Stable', lastVisit: '2026-03-18', avatarUrl: '' },
  { id: '6', name: 'Sarah Connor', age: 41, condition: 'Orthopedic surgery', status: 'Stable', lastVisit: '2026-03-24', avatarUrl: '' },
];

export const Patients = () => {
  const { patients, setPatients, viewMode, setViewMode } = usePatientStore();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (patients.length === 0) {
      setPatients(mockPatients);
    }
  }, [patients.length, setPatients]);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'Critical': return 'var(--danger)';
      case 'Stable': return 'var(--success)';
      case 'Recovering': return 'var(--primary)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div className="patients-container animate-fade-in">
      <div className="patients-header flex-between" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontWeight: 700, fontSize: '1.5rem' }}>Patient Directory</h1>
        
        <div className="patients-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="search-box" style={{ width: '280px', position: 'relative' }}>
            <Input 
              placeholder="Search patients by name or condition..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          </div>
          
          <div className="view-toggle" style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
            <Button 
              variant="ghost" 
              className={viewMode === 'grid' ? 'active-view' : ''} 
              onClick={() => setViewMode('grid')}
              style={{ borderRadius: 'var(--radius-md) 0 0 var(--radius-md)', padding: '0.625rem', background: viewMode === 'grid' ? 'var(--primary-light)' : 'transparent', color: viewMode === 'grid' ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              <LayoutGrid size={18} />
            </Button>
            <Button 
              variant="ghost" 
              className={viewMode === 'list' ? 'active-view' : ''} 
              onClick={() => setViewMode('list')}
              style={{ borderRadius: '0 var(--radius-md) var(--radius-md) 0', padding: '0.625rem', background: viewMode === 'list' ? 'var(--primary-light)' : 'transparent', color: viewMode === 'list' ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              <List size={18} />
            </Button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="patients-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredPatients.map(patient => (
            <Card key={patient.id} className="patient-card">
              <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div className="avatar flex-center" style={{ width: '48px', height: '48px', background: 'var(--surface-hover)', borderRadius: 'var(--radius-full)', color: 'var(--primary)', fontWeight: 'bold' }}>
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{patient.name}</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Age: {patient.age}</p>
                  </div>
                </div>
                <div style={{ padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, background: `${getStatusColor(patient.status)}15`, color: getStatusColor(patient.status) }}>
                  {patient.status}
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem', background: 'var(--surface-hover)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'inline-block', width: '70px' }}>Condition</span> 
                  <span style={{ fontWeight: 500 }}>{patient.condition}</span>
                </p>
                <p style={{ fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'inline-block', width: '70px' }}>Last Visit</span> 
                  <span style={{ fontWeight: 500 }}>{new Date(patient.lastVisit).toLocaleDateString()}</span>
                </p>
              </div>
              <div>
                <Button variant="outline" className="w-full" style={{ width: '100%' }}>View Records</Button>
              </div>
            </Card>
          ))}
          {filteredPatients.length === 0 && (
            <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No patients found matching your search.
            </div>
          )}
        </div>
      ) : (
        <Card className="patients-list-card" style={{ padding: 0, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead style={{ background: 'var(--surface-hover)' }}>
              <tr>
                <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>Patient Details</th>
                <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>Age</th>
                <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>Condition</th>
                <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>Status</th>
                <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>Last Visit</th>
                <th style={{ padding: '1.25rem 1.5rem', textAlign: 'right', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(patient => (
                <tr key={patient.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background var(--transition-fast)' }} className="patient-list-row">
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div className="avatar flex-center" style={{ width: '36px', height: '36px', background: 'var(--primary-light)', borderRadius: 'var(--radius-full)', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 'bold' }}>
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{patient.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{patient.age}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>{patient.condition}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, background: `${getStatusColor(patient.status)}15`, color: getStatusColor(patient.status) }}>
                      {patient.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{new Date(patient.lastVisit).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <Button variant="ghost" size="sm">Details</Button>
                  </td>
                </tr>
              ))}
              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No patients found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
};
