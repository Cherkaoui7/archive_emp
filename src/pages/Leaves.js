import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLeave, useLeaveBalance } from '../contexts/LeaveContext';
import { useEmployees } from '../contexts/EmployeesContext';
import { useToast } from '../components/Toast';

const Leaves = () => {
  const navigate = useNavigate();
  const { leaves, leaveTypes, addLeave, approveLeave, rejectLeave, deleteLeave, stats } = useLeave();
  const { employees } = useEmployees();
  const { success, error } = useToast();
  
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [rejectMotif, setRejectMotif] = useState('');
  
  const [formData, setFormData] = useState({
    employeeId: '',
    type: 'conge_paye',
    dateDebut: '',
    dateFin: '',
    jours: 0,
    motif: ''
  });

  const filteredLeaves = useMemo(() => {
    if (filter === 'all') return leaves;
    return leaves.filter(l => l.statut === filter);
  }, [leaves, filter]);

  const getEmployee = (id) => employees.find(e => e.id === parseInt(id));

  const calculateDays = (start, end) => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const handleDateChange = (field, value) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      if (newData.dateDebut && newData.dateFin) {
        newData.jours = calculateDays(newData.dateDebut, newData.dateFin);
      }
      return newData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.employeeId || !formData.dateDebut || !formData.dateFin) {
      error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    addLeave(formData);
    success('Demande de congé soumise avec succès!');
    setShowForm(false);
    setFormData({ employeeId: '', type: 'conge_paye', dateDebut: '', dateFin: '', jours: 0, motif: '' });
  };

  const handleApprove = (leave) => {
    approveLeave(leave.id, 'Admin');
    success('Congé approuvé avec succès!');
  };

  const handleReject = (leave) => {
    if (!rejectMotif.trim()) {
      error('Veuillez indiquer le motif du rejet');
      return;
    }
    rejectLeave(leave.id, 'Admin', rejectMotif);
    success('Congé rejeté');
    setSelectedLeave(null);
    setRejectMotif('');
  };

  const getStatusBadge = (status) => {
    const badges = {
      en_attente: { class: 'warning', label: 'En attente' },
      approuve: { class: 'success', label: 'Approuvé' },
      rejete: { class: 'danger', label: 'Rejeté' }
    };
    return badges[status] || badges.en_attente;
  };

  const getTypeLabel = (typeId) => {
    const type = leaveTypes.find(t => t.id === typeId);
    return type ? type.label : typeId;
  };

  return (
    <div className="leaves-page">
      <div className="page-header">
        <h1>🏖️ Gestion des Congés</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Annuler' : '➕ Nouvelle Demande'}
        </button>
      </div>

      {showForm && (
        <div className="leave-form-card">
          <h3>📝 Nouvelle Demande de Congé</h3>
          <form onSubmit={handleSubmit} className="leave-form">
            <div className="form-row two-col">
              <div className="form-group">
                <label>Employé *</label>
                <select 
                  value={formData.employeeId} 
                  onChange={(e) => setFormData({...formData, employeeId: parseInt(e.target.value)})}
                  required
                >
                  <option value="">Sélectionner un employé...</option>
                  {employees.filter(e => e.statut === 'Actif').map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.prenom} {emp.nom}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Type de congé *</label>
                <select 
                  value={formData.type} 
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  {leaveTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row three-col">
              <div className="form-group">
                <label>Date de début *</label>
                <input 
                  type="date" 
                  value={formData.dateDebut}
                  onChange={(e) => handleDateChange('dateDebut', e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Date de fin *</label>
                <input 
                  type="date" 
                  value={formData.dateFin}
                  onChange={(e) => handleDateChange('dateFin', e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Nombre de jours</label>
                <input type="number" value={formData.jours} readOnly className="readonly" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Motif / Commentaire</label>
                <textarea 
                  value={formData.motif}
                  onChange={(e) => setFormData({...formData, motif: e.target.value})}
                  placeholder="Raison du congé..."
                  rows="3"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary">Soumettre la demande</button>
          </form>
        </div>
      )}

      <div className="stats-cards">
        <div className="stat-card small">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card small warning">
          <span className="stat-value">{stats.enAttente}</span>
          <span className="stat-label">En attente</span>
        </div>
        <div className="stat-card small success">
          <span className="stat-value">{stats.approuve}</span>
          <span className="stat-label">Approuvés</span>
        </div>
        <div className="stat-card small danger">
          <span className="stat-value">{stats.rejete}</span>
          <span className="stat-label">Rejetés</span>
        </div>
      </div>

      <div className="filter-bar">
        <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          Toutes
        </button>
        <button className={`filter-btn ${filter === 'en_attente' ? 'active' : ''}`} onClick={() => setFilter('en_attente')}>
          En attente
        </button>
        <button className={`filter-btn ${filter === 'approuve' ? 'active' : ''}`} onClick={() => setFilter('approuve')}>
          Approuvés
        </button>
        <button className={`filter-btn ${filter === 'rejete' ? 'active' : ''}`} onClick={() => setFilter('rejete')}>
          Rejetés
        </button>
      </div>

      <div className="leaves-list">
        {filteredLeaves.length === 0 ? (
          <div className="empty-state">
            <p>Aucun congé trouvé</p>
          </div>
        ) : (
          filteredLeaves.map(leave => {
            const emp = getEmployee(leave.employeeId);
            const status = getStatusBadge(leave.statut);
            
            return (
              <div key={leave.id} className="leave-card">
                <div className="leave-header">
                  <div className="leave-employee">
                    <div className="avatar-small">
                      {emp ? `${emp.nom.charAt(0)}${emp.prenom.charAt(0)}` : '?'}
                    </div>
                    <div className="leave-info">
                      <strong>{emp ? `${emp.prenom} ${emp.nom}` : 'Employé inconnu'}</strong>
                      <span>{emp?.poste}</span>
                    </div>
                  </div>
                  <span className={`badge badge-${status.class}`}>{status.label}</span>
                </div>
                
                <div className="leave-details">
                  <div className="detail">
                    <span className="label">Type:</span>
                    <span>{getTypeLabel(leave.type)}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Du:</span>
                    <span>{new Date(leave.dateDebut).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Au:</span>
                    <span>{new Date(leave.dateFin).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Jours:</span>
                    <span>{leave.jours}</span>
                  </div>
                  <div className="detail full">
                    <span className="label">Motif:</span>
                    <span>{leave.motif || 'Non spécifié'}</span>
                  </div>
                </div>

                {leave.statut === 'en_attente' && (
                  <div className="leave-actions">
                    <button className="btn-success" onClick={() => handleApprove(leave)}>
                      ✅ Approuver
                    </button>
                    <button className="btn-secondary" onClick={() => setSelectedLeave(leave)}>
                      ❌ Rejeter
                    </button>
                  </div>
                )}

                {selectedLeave?.id === leave.id && (
                  <div className="reject-form">
                    <textarea 
                      placeholder="Motif du rejet..."
                      value={rejectMotif}
                      onChange={(e) => setRejectMotif(e.target.value)}
                    />
                    <div className="reject-actions">
                      <button className="btn-danger" onClick={() => handleReject(leave)}>
                        Confirmer le rejet
                      </button>
                      <button className="btn-secondary" onClick={() => { setSelectedLeave(null); setRejectMotif(''); }}>
                        Annuler
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Leaves;
