import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployees, CONTRACT_TYPES, DIPLOMA_TYPES, FAMILY_SITUATIONS, MOROCCAN_CITIES } from '../contexts/EmployeesContext';
import { useToast } from '../components/Toast';
import { validateCIN, validateEmail, validatePhoneMAR, formatCurrency } from '../utils/formatters';

const AddEmployee = () => {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees();
  const { success, error } = useToast();
  
  const [formData, setFormData] = useState({
    cin: '',
    nom: '',
    prenom: '',
    dateNaissance: '',
    lieuNaissance: '',
    service: 'Informatique',
    poste: '',
    statut: 'Actif',
    email: '',
    telephone: '',
    adresse: '',
    ville: 'Casablanca',
    codePostal: '',
    cnss: '',
    contratType: 'CDI',
    dateEntree: '',
    dateSortie: '',
    salaire: '',
    indemnites: '',
    situationFamiliale: 'Célibataire',
    nombreEnfants: 0,
    banque: '',
    rib: ''
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [activeTab, setActiveTab] = useState('informations');

  const services = ['Informatique', 'Ressources Humaines', 'Finance', 'Marketing', 'Commercial', 'Production', 'Administration'];
  const statuts = ['Actif', 'En congès', 'Retraité', 'Détaché', 'Maladie'];
  const banques = ['Attijariwafa Bank', 'BMCE Bank', 'CIH Bank', 'Crédit du Maroc', 'Société Générale', 'Al Barid Bank', 'Poste Cash'];

  const validateField = (name, value) => {
    switch (name) {
      case 'cin':
        if (!value.trim()) return 'CIN requis';
        if (!validateCIN(value)) return 'Format: AB12345 ou A12345678';
        return '';
      case 'email':
        if (value && !validateEmail(value)) return 'Email invalide';
        return '';
      case 'telephone':
        if (value && !validatePhoneMAR(value)) return 'Format: 06XXXXXXXX ou 07XXXXXXXX';
        return '';
      case 'salaire':
        if (value && isNaN(parseFloat(value))) return 'Salaire invalide';
        return '';
      default:
        return '';
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.cin.trim()) newErrors.cin = 'CIN requis';
    else if (!validateCIN(formData.cin)) newErrors.cin = 'Format: AB12345 ou A12345678';
    if (!formData.nom.trim()) newErrors.nom = 'Nom requis';
    if (!formData.prenom.trim()) newErrors.prenom = 'Prénom requis';
    if (!formData.dateNaissance) newErrors.dateNaissance = 'Date de naissance requise';
    if (!formData.dateEntree) newErrors.dateEntree = "Date d'entrée requise";
    if (formData.email && !validateEmail(formData.email)) newErrors.email = 'Email invalide';
    if (formData.salaire && isNaN(parseFloat(formData.salaire))) newErrors.salaire = 'Salaire invalide';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;
    
    if (name === 'cin') {
      newValue = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    } else if (name === 'nom' || name === 'prenom' || name === 'lieuNaissance') {
      newValue = value.charAt(0).toUpperCase() + value.slice(1);
    } else if (name === 'telephone') {
      newValue = value.replace(/[^0-9]/g, '');
    }
    
    setFormData(prev => ({ ...prev, [name]: newValue }));
    
    if (touched[name]) {
      const fieldError = validateField(name, newValue);
      setErrors(prev => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const employeeData = {
        ...formData,
        salaire: parseFloat(formData.salaire) || 0,
        indemnites: parseFloat(formData.indemnites) || 0,
        nombreEnfants: parseInt(formData.nombreEnfants) || 0
      };
      addEmployee(employeeData);
      success('Employé ajouté avec succès!');
      navigate('/employees');
    } else {
      error('Veuillez corriger les erreurs dans le formulaire');
    }
  };

  const tabs = [
    { id: 'informations', label: '👤 Informations personnelles' },
    { id: 'professionnel', label: '💼 Poste & Contrat' },
    { id: 'salaire', label: '💰 Salaire & Banque' },
    { id: 'famille', label: '🏠 Situation familiale' }
  ];

  return (
    <div className="add-employee">
      <div className="page-header">
        <h1>➕ Ajouter un Nouvel Employé</h1>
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
                <label htmlFor="cin">CIN *</label>
                <input
                  type="text"
                  id="cin"
                  name="cin"
                  value={formData.cin}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.cin && touched.cin ? 'error' : touched.cin && !errors.cin ? 'valid' : ''}
                  placeholder="AB12345"
                  maxLength={9}
                />
                {touched.cin && errors.cin ? (
                  <span className="validation-feedback error">{errors.cin}</span>
                ) : touched.cin && !errors.cin && formData.cin ? (
                  <span className="validation-feedback success">✓ CIN valide</span>
                ) : null}
              </div>
               
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email && touched.email ? 'error' : touched.email && !errors.email && formData.email ? 'valid' : ''}
                  placeholder="employe@email.com"
                />
                {touched.email && errors.email ? (
                  <span className="validation-feedback error">{errors.email}</span>
                ) : touched.email && !errors.email && formData.email ? (
                  <span className="validation-feedback success">✓ Email valide</span>
                ) : null}
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="nom">Nom *</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  className={errors.nom ? 'error' : ''}
                  placeholder="Ben Ali"
                />
                {errors.nom && <span className="error-text">{errors.nom}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="prenom">Prénom *</label>
                <input
                  type="text"
                  id="prenom"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  className={errors.prenom ? 'error' : ''}
                  placeholder="Mohammed"
                />
                {errors.prenom && <span className="error-text">{errors.prenom}</span>}
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="dateNaissance">Date de naissance *</label>
                <input
                  type="date"
                  id="dateNaissance"
                  name="dateNaissance"
                  value={formData.dateNaissance}
                  onChange={handleChange}
                  className={errors.dateNaissance ? 'error' : ''}
                />
                {errors.dateNaissance && <span className="error-text">{errors.dateNaissance}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="lieuNaissance">Lieu de naissance</label>
                <input
                  type="text"
                  id="lieuNaissance"
                  name="lieuNaissance"
                  value={formData.lieuNaissance}
                  onChange={handleChange}
                  placeholder="Casablanca"
                />
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="telephone">Téléphone</label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  placeholder="0612345678"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="adresse">Adresse</label>
                <input
                  type="text"
                  id="adresse"
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  placeholder="123 Rue Mohammed V"
                />
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="ville">Ville</label>
                <select id="ville" name="ville" value={formData.ville} onChange={handleChange}>
                  {MOROCCAN_CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="codePostal">Code postal</label>
                <input
                  type="text"
                  id="codePostal"
                  name="codePostal"
                  value={formData.codePostal}
                  onChange={handleChange}
                  placeholder="20000"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'professionnel' && (
          <div className="form-section">
            <h3>Informations Professionnelles</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="service">Service</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange}>
                  {services.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="poste">Poste / Fonction</label>
                <input
                  type="text"
                  id="poste"
                  name="poste"
                  value={formData.poste}
                  onChange={handleChange}
                  placeholder="Développeur Senior"
                />
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="statut">Statut</label>
                <select id="statut" name="statut" value={formData.statut} onChange={handleChange}>
                  {statuts.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="cnss">Numéro CNSS</label>
                <input
                  type="text"
                  id="cnss"
                  name="cnss"
                  value={formData.cnss}
                  onChange={handleChange}
                  placeholder="12345678"
                />
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="contratType">Type de contrat</label>
                <select id="contratType" name="contratType" value={formData.contratType} onChange={handleChange}>
                  {CONTRACT_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="dateEntree">Date d'entrée *</label>
                <input
                  type="date"
                  id="dateEntree"
                  name="dateEntree"
                  value={formData.dateEntree}
                  onChange={handleChange}
                  className={errors.dateEntree ? 'error' : ''}
                />
                {errors.dateEntree && <span className="error-text">{errors.dateEntree}</span>}
              </div>
            </div>

            {formData.contratType === 'CDD' || formData.contratType === 'Stage' || formData.contratType === 'Intérim' ? (
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dateSortie">Date de fin de contrat</label>
                  <input
                    type="date"
                    id="dateSortie"
                    name="dateSortie"
                    value={formData.dateSortie}
                    onChange={handleChange}
                  />
                </div>
              </div>
            ) : null}
          </div>
        )}

        {activeTab === 'salaire' && (
          <div className="form-section">
            <h3>Informations Salariales & Bancaires</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="salaire">Salaire de base (MAD)</label>
                <input
                  type="number"
                  id="salaire"
                  name="salaire"
                  value={formData.salaire}
                  onChange={handleChange}
                  className={errors.salaire ? 'error' : ''}
                  placeholder="5000"
                  min="0"
                />
                {errors.salaire && <span className="error-text">{errors.salaire}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="indemnites">Indemnités (MAD)</label>
                <input
                  type="number"
                  id="indemnites"
                  name="indemnites"
                  value={formData.indemnites}
                  onChange={handleChange}
                  placeholder="1000"
                  min="0"
                />
              </div>
            </div>

            <div className="salaire-preview">
              <div className="preview-row">
                <span>Salaire mensuel brut:</span>
                <strong>{parseFloat(formData.salaire || 0).toLocaleString('fr-MA')} MAD</strong>
              </div>
              <div className="preview-row">
                <span>Indemnités:</span>
                <strong>{parseFloat(formData.indemnites || 0).toLocaleString('fr-MA')} MAD</strong>
              </div>
              <div className="preview-row total">
                <span>Total mensuel:</span>
                <strong>{(parseFloat(formData.salaire || 0) + parseFloat(formData.indemnites || 0)).toLocaleString('fr-MA')} MAD</strong>
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="banque">Banque</label>
                <select id="banque" name="banque" value={formData.banque} onChange={handleChange}>
                  <option value="">Sélectionner...</option>
                  {banques.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="rib">RIB (24 caractères)</label>
                <input
                  type="text"
                  id="rib"
                  name="rib"
                  value={formData.rib}
                  onChange={handleChange}
                  placeholder="123456789012345678901234"
                  maxLength="24"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'famille' && (
          <div className="form-section">
            <h3>Situation Familiale</h3>
            <div className="form-row two-col">
              <div className="form-group">
                <label htmlFor="situationFamiliale">Situation familiale</label>
                <select id="situationFamiliale" name="situationFamiliale" value={formData.situationFamiliale} onChange={handleChange}>
                  {FAMILY_SITUATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="nombreEnfants">Nombre d'enfants à charge</label>
                <input
                  type="number"
                  id="nombreEnfants"
                  name="nombreEnfants"
                  value={formData.nombreEnfants}
                  onChange={handleChange}
                  min="0"
                  max="10"
                />
              </div>
            </div>

            <div className="family-info-card">
              <h4>ℹ️ Informations CNSS</h4>
              <p>Les allocations familiales sont versées par la CNSS pour les enfants à charge (jusqu'à 18 ans, ou 21 ans pour les étudiants).</p>
              <ul>
                <li>2 premiers enfants: 200 MAD/mois chacun</li>
                <li>3ème enfant et plus: 100 MAD/mois chacun</li>
              </ul>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/employees')}>
            Annuler
          </button>
          <button type="button" className="btn-secondary" onClick={() => {
            const tabs = ['informations', 'professionnel', 'salaire', 'famille'];
            const currentIndex = tabs.indexOf(activeTab);
            if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1]);
          }}>
            Précédent
          </button>
          {activeTab !== 'famille' ? (
            <button type="button" className="btn-primary" onClick={() => {
              const tabs = ['informations', 'professionnel', 'salaire', 'famille'];
              const currentIndex = tabs.indexOf(activeTab);
              if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1]);
            }}>
              Suivant
            </button>
          ) : (
            <button type="submit" className="btn-primary">
              ✅ Enregistrer l'employé
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
