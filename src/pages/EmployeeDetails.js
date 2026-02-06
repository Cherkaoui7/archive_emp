import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEmployees } from '../contexts/EmployeesContext';
import { useLeave } from '../contexts/LeaveContext';
import { useDocuments } from '../contexts/DocumentContext';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, deleteEmployee } = useEmployees();
  const { getEmployeeLeaves, leaveTypes } = useLeave();
  const { getEmployeeDocuments } = useDocuments();
  
  const [activeTab, setActiveTab] = useState('informations');
  
  const employee = employees.find(e => e.id === parseInt(id));
  const employeeLeaves = getEmployeeLeaves(parseInt(id));
  const employeeDocuments = getEmployeeDocuments(parseInt(id));

  if (!employee) {
    return (
      <div className="not-found">
        <h2>Employé non trouvé</h2>
        <button className="btn-primary" onClick={() => navigate('/employees')}>
          Retour à la liste
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Supprimer cet employé ?')) {
      deleteEmployee(employee.id);
      navigate('/employees');
    }
  };

  const calculateAge = (dateNaiss) => {
    return new Date().getFullYear() - new Date(dateNaiss).getFullYear();
  };

  const calculateSeniority = (dateEntree) => {
    const years = new Date().getFullYear() - new Date(dateEntree).getFullYear();
    return years;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-MA', { 
      style: 'currency', 
      currency: 'MAD',
      minimumFractionDigits: 0 
    }).format(amount);
  };

  const tabs = [
    { id: 'informations', label: '👤 Informations personnelles' },
    { id: 'professionnel', label: '💼 Poste & Contrat' },
    { id: 'salaire', label: '💰 Salaire & Banque' },
    { id: 'famille', label: '🏠 Situation familiale' },
    { id: 'conges', label: '🏖️ Congés' },
    { id: 'documents', label: '📁 Documents' }
  ];

  return (
    <div className="employee-details">
      <div className="page-header">
        <h1>👤 Détails de l'Employé</h1>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => navigate('/employees')}>
            ← Retour
          </button>
          <button className="btn-primary" onClick={() => navigate(`/employees/${employee.id}/edit`)}>
            ✏️ Modifier
          </button>
        </div>
      </div>

      <div className="details-card enhanced">
        <div className="details-header">
          <div className="avatar-large">
            {employee.nom?.charAt(0)}{employee.prenom?.charAt(0)}
          </div>
          <div className="details-title">
            <h2>{employee.prenom} {employee.nom}</h2>
            <p>{employee.poste || 'Sans poste'} - {employee.service}</p>
            <div className="header-badges">
              <span className={`badge badge-status badge-${employee.statut?.toLowerCase().replace(/ /g, '')}`}>
                {employee.statut}
              </span>
              <span className={`badge badge-contract badge-${employee.contratType?.toLowerCase()}`}>
                {employee.contratType}
              </span>
            </div>
          </div>
        </div>

        <div className="details-tabs">
          {tabs.map(tab => (
            <button 
              key={tab.id} 
              className={`detail-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {activeTab === 'informations' && (
            <div className="detail-section">
              <h3>📋 Informations Personnelles</h3>
              <div className="detail-grid">
                <div className="detail-field">
                  <span className="field-label">CIN</span>
                  <span className="field-value">{employee.cin}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Nom complet</span>
                  <span className="field-value">{employee.nom} {employee.prenom}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Date de naissance</span>
                  <span className="field-value">
                    {new Date(employee.dateNaissance).toLocaleDateString('fr-FR')} 
                    ({calculateAge(employee.dateNaissance)} ans)
                  </span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Lieu de naissance</span>
                  <span className="field-value">{employee.lieuNaissance || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Email</span>
                  <span className="field-value">{employee.email || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Téléphone</span>
                  <span className="field-value">{employee.telephone || '-'}</span>
                </div>
                <div className="detail-field full">
                  <span className="field-label">Adresse</span>
                  <span className="field-value">{employee.adresse || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Ville</span>
                  <span className="field-value">{employee.ville || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Code postal</span>
                  <span className="field-value">{employee.codePostal || '-'}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'professionnel' && (
            <div className="detail-section">
              <h3>💼 Informations Professionnelles</h3>
              <div className="detail-grid">
                <div className="detail-field">
                  <span className="field-label">Service</span>
                  <span className={`badge badge-${employee.service?.toLowerCase().replace(/ /g, '')}`}>
                    {employee.service}
                  </span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Poste / Fonction</span>
                  <span className="field-value">{employee.poste || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Numéro CNSS</span>
                  <span className="field-value badge-cnss">{employee.cnss || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Type de contrat</span>
                  <span className={`badge badge-contract badge-${employee.contratType?.toLowerCase()}`}>
                    {employee.contratType}
                  </span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Date d'entrée</span>
                  <span className="field-value">
                    {employee.dateEntree ? new Date(employee.dateEntree).toLocaleDateString('fr-FR') : '-'}
                  </span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Ancienneté</span>
                  <span className="field-value">
                    {employee.dateEntree ? calculateSeniority(employee.dateEntree) + ' ans' : '-'}
                  </span>
                </div>
                {employee.dateSortie && (
                  <div className="detail-field">
                    <span className="field-label">Date de fin de contrat</span>
                    <span className="field-value warning">
                      {new Date(employee.dateSortie).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'salaire' && (
            <div className="detail-section">
              <h3>💰 Informations Salariales & Bancaires</h3>
              <div className="salary-summary">
                <div className="salary-card">
                  <span className="salary-label">Salaire de base</span>
                  <span className="salary-amount">{formatCurrency(employee.salaire || 0)}</span>
                </div>
                <div className="salary-card">
                  <span className="salary-label">Indemnités</span>
                  <span className="salary-amount">{formatCurrency(employee.indemnites || 0)}</span>
                </div>
                <div className="salary-card total">
                  <span className="salary-label">Total mensuel</span>
                  <span className="salary-amount">
                    {formatCurrency((parseFloat(employee.salaire) || 0) + (parseFloat(employee.indemnites) || 0))}
                  </span>
                </div>
              </div>
              <div className="detail-grid">
                <div className="detail-field">
                  <span className="field-label">Banque</span>
                  <span className="field-value">{employee.banque || '-'}</span>
                </div>
                <div className="detail-field full">
                  <span className="field-label">RIB</span>
                  <span className="field-value mono">{employee.rib || '-'}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'famille' && (
            <div className="detail-section">
              <h3>🏠 Situation Familiale</h3>
              <div className="detail-grid">
                <div className="detail-field">
                  <span className="field-label">Situation familiale</span>
                  <span className="field-value">{employee.situationFamiliale || '-'}</span>
                </div>
                <div className="detail-field">
                  <span className="field-label">Nombre d'enfants à charge</span>
                  <span className="field-value">{employee.nombreEnfants || 0}</span>
                </div>
              </div>
              <div className="family-info-box">
                <h4>ℹ️ Informations CNSS - Allocations Familiales</h4>
                <ul>
                  <li>2 premiers enfants: <strong>200 MAD/mois</strong> chacun</li>
                  <li>3ème enfant et plus: <strong>100 MAD/mois</strong> chacun</li>
                  <li>Total allocations familiales: <strong>
                    {formatCurrency(((employee.nombreEnfants || 0) >= 3 
                      ? 200 * 2 + 100 * ((employee.nombreEnfants || 0) - 2)
                      : 200 * (employee.nombreEnfants || 0)))}
                    /mois</strong>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'conges' && (
            <div className="detail-section">
              <h3>🏖️ Historique des Congés</h3>
              {employeeLeaves.length === 0 ? (
                <div className="empty-state">
                  <p>Aucun congé enregistré pour cet employé</p>
                </div>
              ) : (
                <div className="leaves-history">
                  {employeeLeaves.map(leave => {
                    const type = leaveTypes.find(t => t.id === leave.type);
                    return (
                      <div key={leave.id} className="leave-history-item">
                        <div className="leave-type">
                          <span className="leave-color" style={{background: type?.color || '#6b7280'}}></span>
                          <span>{type?.label || leave.type}</span>
                        </div>
                        <div className="leave-dates">
                          {new Date(leave.dateDebut).toLocaleDateString('fr-FR')} - {new Date(leave.dateFin).toLocaleDateString('fr-FR')}
                        </div>
                        <div className="leave-days">{leave.jours} jour(s)</div>
                        <span className={`badge badge-status badge-${leave.statut === 'approuve' ? 'actif' : leave.statut === 'en_attente' ? 'warning' : 'danger'}`}>
                          {leave.statut === 'approuve' ? 'Approuvé' : leave.statut === 'en_attente' ? 'En attente' : 'Rejeté'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="detail-section">
              <h3>📁 Documents Archivés</h3>
              {employeeDocuments.length === 0 ? (
                <div className="empty-state">
                  <p>Aucun document archivé pour cet employé</p>
                </div>
              ) : (
                <div className="documents-list">
                  {employeeDocuments.map(doc => (
                    <div key={doc.id} className="document-item">
                      <span className="doc-icon">📄</span>
                      <div className="doc-info">
                        <span className="doc-name">{doc.name}</span>
                        <span className="doc-date">Ajouté le {new Date(doc.uploadDate).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <button className="btn-icon" title="Télécharger">📥</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="details-actions">
          <button className="btn-danger" onClick={handleDelete}>
            🗑️ Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
