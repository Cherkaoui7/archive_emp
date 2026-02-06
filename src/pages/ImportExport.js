import { useState, useRef } from 'react';
import { useEmployees } from '../contexts/EmployeesContext';
import { exportToExcel, importFromExcel, downloadTemplate } from '../utils/excelUtils';

const ImportExport = () => {
  const { importEmployees, employees } = useEmployees();
  const fileInputRef = useRef(null);
  const [importResult, setImportResult] = useState(null);
  const [isImporting, setIsImporting] = useState(false);

  const handleExport = () => {
    exportToExcel(employees);
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const data = await importFromExcel(file);
      const result = importEmployees(data);
      setImportResult(result);
    } catch (error) {
      setImportResult({ error: 'Erreur lors de l\'importation du fichier' });
    }
    setIsImporting(false);
    e.target.value = '';
  };

  return (
    <div className="import-export">
      <div className="page-header">
        <h1>📊 Import / Export</h1>
      </div>

      <div className="import-export-grid">
        <div className="card">
          <h3>📤 Export</h3>
          <p>Exporter tous les employés ou une sélection vers un fichier Excel</p>
          <button className="btn-primary" onClick={handleExport}>
            📥 Exporter vers Excel
          </button>
        </div>

        <div className="card">
          <h3>📥 Import</h3>
          <p>Importer des employés depuis un fichier Excel (.xlsx, .xls)</p>
          <input
            type="file"
            ref={fileInputRef}
            accept=".xlsx,.xls"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
          <button 
            className="btn-primary" 
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
          >
            {isImporting ? '⏳ Importation...' : '📤 Importer depuis Excel'}
          </button>
          <button className="btn-secondary" onClick={downloadTemplate}>
            📋 Télécharger le modèle
          </button>
        </div>
      </div>

      {importResult && (
        <div className={`import-result ${importResult.error ? 'error' : 'success'}`}>
          {importResult.error ? (
            <p>❌ {importResult.error}</p>
          ) : (
            <p>
              ✅ Importation réussie ! 
              {importResult.imported} nouvel(s) employé(s) ajouté(s)
              {importResult.duplicates > 0 && `, ${importResult.duplicates} doublon(s) ignoré(s)`}
            </p>
          )}
        </div>
      )}

      <div className="card info-card">
        <h3>📋 Format du fichier d'import</h3>
        <p>Le fichier Excel doit contenir les colonnes suivantes :</p>
        <ul>
          <li><strong>CIN</strong> - Numéro de carte d'identité (obligatoire)</li>
          <li><strong>Nom</strong> - Nom de famille (obligatoire)</li>
          <li><strong>Prénom</strong> - Prénom (obligatoire)</li>
          <li><strong>Service</strong> - IT, RH, Finance, Marketing, Sales ou Production</li>
          <li><strong>Statut</strong> - Actif, Retraité, Détaché, Conge ou Maladie</li>
          <li><strong>Date de naissance</strong> - Format YYYY-MM-DD</li>
          <li><strong>Email</strong> - Adresse email (optionnel)</li>
          <li><strong>Téléphone</strong> - Numéro de téléphone (optionnel)</li>
        </ul>
        <p>Les employés avec des CIN déjà existants seront ignorés.</p>
      </div>
    </div>
  );
};

export default ImportExport;
