import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEmployees, CONTRACT_TYPES, DIPLOMA_TYPES, FAMILY_SITUATIONS, MOROCCAN_CITIES } from '../contexts/EmployeesContext';
import { useToast } from '../components/Toast';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, updateEmployee } = useEmployees();
  const { success, error } = useToast();
  
  const employee = employees.find(e => e.id === parseInt(id));
  
  const [formData, setFormData] = useState(employee ? {
    ...employee,
    nombreEnfants: employee.nombreEnfants || 0,
    salaire: employee.salaire || '',
    indemnites: employee.indemnites || ''
  } : {});
  
  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('informations');

  useEffect(() => {
    if (employee) {
      setFormData({
        ...employee,
        nombreEnfants: employee.nombreEnfants || 0,
        salaire: employee.salaire || '',
        indemnites: employee.indemnites || ''
      });
    }
  }, [employee]);

  const services = ['Informatique', 'Ressources Humaines', 'Finance', 'Marketing', 'Commercial', 'Production', 'Administration'];
  const statuts = ['Actif', 'En congès', 'Retraité', 'Détaché', 'Maladie'];
  const banques = ['Attijariwafa Bank', 'BMCE Bank', 'CIH Bank', 'Crédit du Maroc', 'Société Générale', 'Al Barid Bank', 'Poste Cash'];

  const validate = () => {
    const newErrors = {};
    if (!formData.cin?.trim()) newErrors.cin = 'CIN requis';
    if (!formData.nom?.trim()) newErrors.nom = 'Nom requis';
    if (!formData.prenom?.trim()) newErrors.prenom = 'Prénom requis';
    if (!formData.dateNaissance) newErrors.dateNaissance = 'Date de naissance requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      updateEmployee(parseInt(id), {
        ...formData,
        salaire: parseFloat(formData.salaire) || 0,
        indemnites: parseFloat(formData.indemnites) || 0,
        nombreEnfants: parseInt(formData.nombreEnfants) || 0
      });
      success('Employé modifié avec succès!');
      navigate(`/employees/${id}`);
    } else {
      error('Veuillez corriger les erreurs');
    }
  };

  const tabs = [
    { id: 'informations', label: '👤 Informations personnelles' },
    { id: 'professionnel', label: '💼 Poste & Contrat' },
    { id: 'salaire', label: '💰 Salaire & Banque' },
    { id: 'famille', label: '🏠 Situation familiale' }
  ];

  if (!employee) return <div className="not-found"><h2>Employé non trouvé</h2></div>;

  return (
    <div className="edit-employee">
      <div className="page-header">
        <h1>✏️ Modifier l'Employé</h1>
        <p>{formData.prenom} {formData.nom}</p>
      </div>

      <div className="form-tabs">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="employee-form enhanced-form">
        {activeTab === 'informations' && (
          <div className="form-section">
            <h3>Informations Personnelles</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label>CIN *</label>
                <input name="cin" value={formData.cin || ''} onChange={handleChange} className={errors.cin ? 'error' : ''} />
                {errors.cin && <span className="error-text">{errors.cin}</span>}
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={formData.email || ''} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Nom *</label>
                <input name="nom" value={formData.nom || ''} onChange={handleChange} className={errors.nom ? 'error' : ''} />
                {errors.nom && <span className="error-text">{errors.nom}</span>}
              </div>
              <div className="form-group">
                <label>Prénom *</label>
                <input name="prenom" value={formData.prenom || ''} onChange={handleChange} className={errors.prenom ? 'error' : ''} />
                {errors.prenom && <span className="error-text">{errors.prenom}</span>}
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Date de naissance *</label>
                <input name="dateNaissance" type="date" value={formData.dateNaissance || ''} onChange={handleChange} className={errors.dateNaissance ? 'error' : ''} />
              </div>
              <div className="form-group">
                <label>Lieu de naissance</label>
                <input name="lieuNaissance" value={formData.lieuNaissance || ''} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Téléphone</label>
                <input name="telephone" value={formData.telephone || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Adresse</label>
                <input name="adresse" value={formData.adresse || ''} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Ville</label>
                <select name="ville" value={formData.ville || 'Casablanca'} onChange={handleChange}>
                  {MOROCCAN_CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Code postal</label>
                <input name="codePostal" value={formData.codePostal || ''} onChange={handleChange} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'professionnel' && (
          <div className="form-section">
            <h3>Informations Professionnelles</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Service</label>
                <select name="service" value={formData.service || 'Informatique'} onChange={handleChange}>
                  {services.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Poste / Fonction</label>
                <input name="poste" value={formData.poste || ''} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Statut</label>
                <select name="statut" value={formData.statut || 'Actif'} onChange={handleChange}>
                  {statuts.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Numéro CNSS</label>
                <input name="cnss" value={formData.cnss || ''} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Type de contrat</label>
                <select name="contratType" value={formData.contratType || 'CDI'} onChange={handleChange}>
                  {CONTRACT_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Date d'entrée</label>
                <input name="dateEntree" type="date" value={formData.dateEntree || ''} onChange={handleChange} />
              </div>
            </div>
            {formData.contratType !== 'CDI' && (
              <div className="form-row">
                <div className="form-group">
                  <label>Date de fin de contrat</label>
                  <input name="dateSortie" type="date" value={formData.dateSortie || ''} onChange={handleChange} />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'salaire' && (
          <div className="form-section">
            <h3>Salaire & Banque</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Salaire de base (MAD)</label>
                <input name="salaire" type="number" value={formData.salaire || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Indemnités (MAD)</label>
                <input name="indemnites" type="number" value={formData.indemnites || ''} onChange={handleChange} />
              </div>
            </div>
            <div className="salaire-preview">
              <div className="preview-row">
                <span>Salaire mensuel:</span>
                <strong>{(parseFloat(formData.salaire || 0) + parseFloat(formData.indemnites || 0)).toLocaleString()} MAD</strong>
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Banque</label>
                <select name="banque" value={formData.banque || ''} onChange={handleChange}>
                  <option value="">Sélectionner...</option>
                  {banques.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>RIB</label>
                <input name="rib" value={formData.rib || ''} onChange={handleChange} maxLength="24" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'famille' && (
          <div className="form-section">
            <h3>Situation Familiale</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Situation familiale</label>
                <select name="situationFamiliale" value={formData.situationFamiliale || 'Célibataire'} onChange={handleChange}>
                  {FAMILY_SITUATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Nombre d'enfants à charge</label>
                <input name="nombreEnfants" type="number" value={formData.nombreEnfants || 0} onChange={handleChange} min="0" max="10" />
              </div>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Annuler</button>
          <button type="submit" className="btn-primary">Enregistrer les modifications</button>
        </div>
      </form>
    </div>
  );
};

export default EditEmployee;
