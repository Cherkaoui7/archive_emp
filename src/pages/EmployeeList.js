import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployees, MOROCCAN_CITIES } from '../contexts/EmployeesContext';
import { useToast } from '../components/Toast';
import { exportToExcel } from '../utils/excelUtils';

const EmployeeList = () => {
  const { employees, deleteEmployee, deleteEmployees, bulkUpdateStatus, bulkUpdateService } = useEmployees();
  const navigate = useNavigate();
  const { success, error } = useToast();
  
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    service: '',
    statut: '',
    contratType: '',
    ville: '',
    dateFrom: '',
    dateTo: ''
  });
  const [selected, setSelected] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [bulkStatus, setBulkStatus] = useState('');
  const [bulkService, setBulkService] = useState('');
  const [viewMode, setViewMode] = useState('table');

  const services = ['Informatique', 'Ressources Humaines', 'Finance', 'Marketing', 'Commercial', 'Production', 'Administration'];
  const statuts = ['Actif', 'En congès', 'Retraité', 'Détaché', 'Maladie'];

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = 
        search === '' ||
        emp.nom.toLowerCase().includes(search.toLowerCase()) ||
        emp.prenom.toLowerCase().includes(search.toLowerCase()) ||
        emp.cin.toLowerCase().includes(search.toLowerCase()) ||
        emp.email?.toLowerCase().includes(search.toLowerCase());
      
      const matchesService = filters.service === '' || emp.service === filters.service;
      const matchesStatut = filters.statut === '' || emp.statut === filters.statut;
      const matchesContrat = filters.contratType === '' || emp.contratType === filters.contratType;
      const matchesVille = filters.ville === '' || emp.ville === filters.ville;
      
      let matchesDate = true;
      if (filters.dateFrom) matchesDate = matchesDate && emp.dateEntree >= filters.dateFrom;
      if (filters.dateTo) matchesDate = matchesDate && emp.dateEntree <= filters.dateTo;
      
      return matchesSearch && matchesService && matchesStatut && matchesContrat && matchesVille && matchesDate;
    });
  }, [employees, search, filters]);

  const toggleSelectAll = () => {
    if (selected.length === filteredEmployees.length) {
      setSelected([]);
    } else {
      setSelected(filteredEmployees.map(e => e.id));
    }
  };

  const toggleSelect = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Supprimer ${selected.length} employé(s) ?`)) {
      deleteEmployees(selected);
      success(`${selected.length} employé(s) supprimé(s)`);
      setSelected([]);
      setShowBulkActions(false);
    }
  };

  const handleBulkStatus = () => {
    if (bulkStatus && selected.length > 0) {
      bulkUpdateStatus(selected, bulkStatus);
      success('Statut mis à jour');
      setBulkStatus('');
    }
  };

  const handleBulkService = () => {
    if (bulkService && selected.length > 0) {
      bulkUpdateService(selected, bulkService);
      success('Service mis à jour');
      setBulkService('');
    }
  };

  const handleExport = () => {
    const dataToExport = selected.length > 0 
      ? employees.filter(e => selected.includes(e.id))
      : filteredEmployees;
    exportToExcel(dataToExport);
  };

  const clearFilters = () => {
    setFilters({ service: '', statut: '', contratType: '', ville: '', dateFrom: '', dateTo: '' });
    setSearch('');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="employee-list">
      <div className="page-header">
        <h1>👥 Liste des Employés</h1>
        <div className="header-actions">
          <div className="view-toggle">
            <button className={viewMode === 'table' ? 'active' : ''} onClick={() => setViewMode('table')}>📋</button>
            <button className={viewMode === 'cards' ? 'active' : ''} onClick={() => setViewMode('cards')}>🔲</button>
          </div>
          <button className="btn-primary" onClick={() => navigate('/add')}>➕ Ajouter</button>
        </div>
      </div>

      <div className="search-filter-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Rechercher par nom, prénom, CIN, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <button className={`btn-secondary filter-toggle ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
          🔍 Filtres
        </button>
        
        {selected.length > 0 && (
          <button className="btn-warning bulk-toggle" onClick={() => setShowBulkActions(!showBulkActions)}>
            📋 Actions ({selected.length})
          </button>
        )}
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>Service</label>
            <select value={filters.service} onChange={(e) => setFilters({...filters, service: e.target.value})}>
              <option value="">Tous</option>
              {services.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Statut</label>
            <select value={filters.statut} onChange={(e) => setFilters({...filters, statut: e.target.value})}>
              <option value="">Tous</option>
              {statuts.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Type contrat</label>
            <select value={filters.contratType} onChange={(e) => setFilters({...filters, contratType: e.target.value})}>
              <option value="">Tous</option>
              <option value="CDI">CDI</option>
              <option value="CDD">CDD</option>
              <option value="Intérim">Intérim</option>
              <option value="Stage">Stage</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Ville</label>
            <select value={filters.ville} onChange={(e) => setFilters({...filters, ville: e.target.value})}>
              <option value="">Toutes</option>
              {MOROCCAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          
          <button className="btn-secondary" onClick={clearFilters}>Effacer</button>
        </div>
      )}

      {showBulkActions && selected.length > 0 && (
        <div className="bulk-actions-panel">
          <h4>Actions sur {selected.length} élément(s)</h4>
          <div className="bulk-actions-row">
            <select value={bulkStatus} onChange={(e) => setBulkStatus(e.target.value)}>
              <option value="">Changer le statut...</option>
              {statuts.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button className="btn-secondary" onClick={handleBulkStatus}>Appliquer</button>
            
            <select value={bulkService} onChange={(e) => setBulkService(e.target.value)}>
              <option value="">Changer le service...</option>
              {services.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button className="btn-secondary" onClick={handleBulkService}>Appliquer</button>
            
            <button className="btn-danger" onClick={handleBulkDelete}>🗑️ Supprimer</button>
            <button className="btn-success" onClick={handleExport}>📊 Exporter</button>
          </div>
        </div>
      )}

      {viewMode === 'table' ? (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th><input type="checkbox" checked={selected.length === filteredEmployees.length && filteredEmployees.length > 0} onChange={toggleSelectAll} /></th>
                <th>CIN</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Service</th>
                <th>Poste</th>
                <th>Contrat</th>
                <th>Statut</th>
                <th>Salaire</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id} className={selected.includes(emp.id) ? 'selected' : ''}>
                  <td><input type="checkbox" checked={selected.includes(emp.id)} onChange={() => toggleSelect(emp.id)} /></td>
                  <td>{emp.cin}</td>
                  <td>{emp.nom}</td>
                  <td>{emp.prenom}</td>
                  <td><span className={`badge badge-${emp.service.toLowerCase().replace(/ /g, '')}`}>{emp.service}</span></td>
                  <td>{emp.poste || '-'}</td>
                  <td><span className={`badge badge-contract badge-${emp.contratType?.toLowerCase()}`}>{emp.contratType}</span></td>
                  <td><span className={`badge badge-status badge-${emp.statut.toLowerCase().replace(/ /g, '')}`}>{emp.statut}</span></td>
                  <td>{formatCurrency((parseFloat(emp.salaire) || 0) + (parseFloat(emp.indemnites) || 0))}</td>
                  <td className="actions-cell">
                    <button className="btn-icon" onClick={() => navigate(`/employees/${emp.id}`)} title="Voir">👁️</button>
                    <button className="btn-icon" onClick={() => navigate(`/employees/${emp.id}/edit`)} title="Modifier">✏️</button>
                    <button className="btn-icon btn-danger" onClick={() => { if (window.confirm('Supprimer?')) deleteEmployee(emp.id); }} title="Supprimer">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="cards-grid">
          {filteredEmployees.map(emp => (
            <div key={emp.id} className="employee-card">
              <div className="card-header">
                <div className="avatar">{emp.nom.charAt(0)}{emp.prenom.charAt(0)}</div>
                <div className="card-actions">
                  <button className="btn-icon" onClick={() => navigate(`/employees/${emp.id}`)}>👁️</button>
                  <button className="btn-icon" onClick={() => navigate(`/employees/${emp.id}/edit`)}>✏️</button>
                </div>
              </div>
              <div className="card-body">
                <h4>{emp.prenom} {emp.nom}</h4>
                <p className="poste">{emp.poste}</p>
                <p className="service">{emp.service}</p>
                <div className="card-badges">
                  <span className={`badge badge-status badge-${emp.statut.toLowerCase().replace(/ /g, '')}`}>{emp.statut}</span>
                  <span className={`badge badge-contract badge-${emp.contratType?.toLowerCase()}`}>{emp.contratType}</span>
                </div>
                <div className="card-info">
                  <span>📍 {emp.ville}</span>
                  <span>💰 {formatCurrency((parseFloat(emp.salaire) || 0) + (parseFloat(emp.indemnites) || 0))}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {filteredEmployees.length === 0 && <div className="no-results"><p>Aucun employé trouvé</p></div>}
    </div>
  );
};

export default EmployeeList;
