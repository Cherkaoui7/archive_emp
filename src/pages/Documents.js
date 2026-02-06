import { useState, useMemo } from 'react';
import { useDocuments, DOCUMENT_TYPES } from '../contexts/DocumentContext';
import { useEmployees } from '../contexts/EmployeesContext';
import { useToast } from '../components/Toast';

const Documents = () => {
  const { documents, documentTypes, addDocument, deleteDocument, getEmployeeDocuments, stats } = useDocuments();
  const { employees } = useEmployees();
  const { success, error } = useToast();
  
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadData, setUploadData] = useState({
    employeeId: '',
    type: 'cin',
    name: '',
    expiryDate: '',
    notes: ''
  });

  const filteredDocuments = useMemo(() => {
    let docs = documents;
    if (selectedEmployee) docs = docs.filter(d => d.employeeId === parseInt(selectedEmployee));
    if (selectedType) docs = docs.filter(d => d.type === selectedType);
    return docs;
  }, [documents, selectedEmployee, selectedType]);

  const getEmployee = (id) => employees.find(e => e.id === parseInt(id));

  const handleUpload = (e) => {
    e.preventDefault();
    if (!uploadData.employeeId || !uploadData.name) {
      error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    addDocument(uploadData);
    success('Document ajouté avec succès!');
    setShowUploadForm(false);
    setUploadData({ employeeId: '', type: 'cin', name: '', expiryDate: '', notes: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer ce document?')) {
      deleteDocument(id);
      success('Document supprimé');
    }
  };

  const getTypeInfo = (typeId) => {
    return documentTypes.find(t => t.id === typeId) || { label: typeId, icon: '📄' };
  };

  const getTypeLabel = (typeId) => {
    const type = documentTypes.find(t => t.id === typeId);
    return type ? type.label : typeId;
  };

  const truncateText = (text, maxLength = 25) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const documentsByEmployee = useMemo(() => {
    const grouped = {};
    filteredDocuments.forEach(doc => {
      if (!grouped[doc.employeeId]) grouped[doc.employeeId] = [];
      grouped[doc.employeeId].push(doc);
    });
    return grouped;
  }, [filteredDocuments]);

  return (
    <div className="documents-page">
      <div className="page-header">
        <h1>📁 Gestion des Documents</h1>
        <button className="btn-primary" onClick={() => setShowUploadForm(!showUploadForm)}>
          {showUploadForm ? '❌ Annuler' : '📤 Téléverser un document'}
        </button>
      </div>

      {(selectedEmployee || selectedType) && (
        <div className="filter-result-info">
          <span>Affichage de {filteredDocuments.length} document(s) sur {documents.length}</span>
          <button className="btn-secondary btn-sm" onClick={() => { setSelectedEmployee(''); setSelectedType(''); }}>
            Effacer les filtres
          </button>
        </div>
      )}

      {showUploadForm && (
        <div className="upload-form-card">
          <h3>📤 Ajouter un Document</h3>
          <form onSubmit={handleUpload} className="upload-form">
            <div className="form-row two-col">
              <div className="form-group">
                <label>Employé *</label>
                <select value={uploadData.employeeId} onChange={(e) => setUploadData({...uploadData, employeeId: e.target.value})} required>
                  <option value="">Sélectionner...</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.prenom} {emp.nom}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Type de document</label>
                <select value={uploadData.type} onChange={(e) => setUploadData({...uploadData, type: e.target.value})}>
                  {documentTypes.map(t => (
                    <option key={t.id} value={t.id}>{t.icon} {t.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label>Nom du fichier *</label>
                <input value={uploadData.name} onChange={(e) => setUploadData({...uploadData, name: e.target.value})} placeholder="CIN_Employe.pdf" required />
              </div>
              <div className="form-group">
                <label>Date d'expiration (optionnel)</label>
                <input type="date" value={uploadData.expiryDate} onChange={(e) => setUploadData({...uploadData, expiryDate: e.target.value})} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Notes / Commentaires</label>
                <textarea value={uploadData.notes} onChange={(e) => setUploadData({...uploadData, notes: e.target.value})} rows="2" />
              </div>
            </div>
            <button type="submit" className="btn-primary">Enregistrer</button>
          </form>
        </div>
      )}

      <div className="stats-cards">
        <div className="stat-card small">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Documents</span>
        </div>
        {documentTypes.slice(0, 4).map(type => (
          <div key={type.id} className="stat-card small" title={type.label}>
            <span className="stat-value">{stats.parType[type.id] || 0}</span>
            <span className="stat-label">{type.icon} {truncateText(type.label, 12)}</span>
          </div>
        ))}
      </div>

      <div className="filter-bar">
        <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}>
          <option value="">Tous les employés</option>
          {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.prenom} {emp.nom}</option>)}
        </select>
        <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
          <option value="">Tous les types</option>
          {documentTypes.map(t => <option key={t.id} value={t.id}>{t.icon} {t.label}</option>)}
        </select>
      </div>

      {Object.keys(documentsByEmployee).length === 0 ? (
        <div className="empty-state"><p>Aucun document trouvé</p></div>
      ) : (
        Object.entries(documentsByEmployee).map(([employeeId, docs]) => {
          const emp = getEmployee(employeeId);
          return (
            <div key={employeeId} className="employee-docs-section">
              <div className="section-header">
                <div className="employee-info">
                  <div className="avatar-small">{emp ? `${emp.nom.charAt(0)}${emp.prenom.charAt(0)}` : '?'}</div>
                  <div>
                    <strong>{emp ? `${emp.prenom} ${emp.nom}` : 'Employé inconnu'}</strong>
                    <span>{emp?.poste}</span>
                  </div>
                </div>
                <span className="docs-count">{docs.length} document(s)</span>
              </div>
              <div className="docs-grid">
                {docs.map(doc => {
                  const typeInfo = getTypeInfo(doc.type);
                  return (
                    <div key={doc.id} className="doc-card" title={doc.name}>
                      <div className="doc-icon">{typeInfo.icon}</div>
                      <div className="doc-info">
                        <strong title={doc.name}>{truncateText(doc.name, 20)}</strong>
                        <span title={typeInfo.label}>{truncateText(typeInfo.label, 20)}</span>
                        <small>Ajouté: {new Date(doc.uploadDate).toLocaleDateString('fr-FR')}</small>
                        {doc.expiryDate && <small className="expiry">Exp: {new Date(doc.expiryDate).toLocaleDateString('fr-FR')}</small>}
                      </div>
                      <div className="doc-actions">
                        <button className="btn-icon" title="Télécharger">📥</button>
                        <button className="btn-icon btn-danger" onClick={() => handleDelete(doc.id)} title="Supprimer">🗑️</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Documents;
