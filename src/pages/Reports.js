import { useState } from 'react';
import { useEmployees } from '../contexts/EmployeesContext';
import { useLeave } from '../contexts/LeaveContext';
import { useDocuments } from '../contexts/DocumentContext';
import { exportToExcel } from '../utils/excelUtils';

const Reports = () => {
  const { employees, stats: empStats } = useEmployees();
  const { leaves, leaveTypes, stats: leaveStats } = useLeave();
  const { stats: docStats } = useDocuments();
  
  const [reportType, setReportType] = useState('employees');
  const [generatedReport, setGeneratedReport] = useState(null);

  const activeEmployees = employees.filter(e => e.statut === 'Actif');

  const generateReport = () => {
    let report = { title: '', data: [], summary: [] };
    
    switch (reportType) {
      case 'employees':
        report.title = 'Rapport des Employés';
        report.data = employees.map(e => ({
          CIN: e.cin,
          Nom: e.nom,
          Prénom: e.prenom,
          Service: e.service,
          Poste: e.poste,
          Statut: e.statut,
          Contrat: e.contratType,
          'Date entrée': e.dateEntree,
          Ville: e.ville,
          Salaire: (parseFloat(e.salaire) || 0) + (parseFloat(e.indemnites) || 0)
        }));
        report.summary = [
          `Total employés: ${empStats.total}`,
          `En activité: ${empStats.actifs}`,
          `En congé: ${empStats.conges}`,
          `Masse salariale mensuelle: ${empStats.masseSalariale.toLocaleString()} MAD`
        ];
        break;
        
      case 'salaries':
        report.title = 'Rapport de la Masse Salariale';
        report.data = activeEmployees.map(e => ({
          Nom: `${e.nom} ${e.prenom}`,
          Service: e.service,
          'Salaire base': e.salaire || 0,
          Indemnités: e.indemnites || 0,
          Total: (parseFloat(e.salaire) || 0) + (parseFloat(e.indemnites) || 0),
          Banque: e.banque,
          RIB: e.rib
        }));
        report.summary = [
          `Nombre d'employés actifs: ${activeEmployees.length}`,
          `Total salaires: ${empStats.totalSalaire.toLocaleString()} MAD`,
          `Total indemnités: ${empStats.totalIndemnites.toLocaleString()} MAD`,
          `Masse salariale totale: ${empStats.masseSalariale.toLocaleString()} MAD`,
          `Salaire moyen: ${Math.round(empStats.masseSalariale / activeEmployees.length).toLocaleString()} MAD`
        ];
        break;
        
      case 'services':
        report.title = 'Répartition par Service';
        report.data = Object.entries(empStats.byService).map(([service, count]) => ({
          Service: service,
          'Nombre employés': count,
          'Pourcentage': `${((count / empStats.total) * 100).toFixed(1)}%`
        }));
        report.summary = [
          `Total services: ${Object.keys(empStats.byService).length}`,
          `Service le plus grand: ${Object.entries(empStats.byService).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}`
        ];
        break;
        
      case 'leaves':
        report.title = 'Rapport des Congés';
        const approvedLeaves = leaves.filter(l => l.statut === 'approuve');
        report.data = approvedLeaves.map(l => {
          const emp = employees.find(e => e.id === l.employeeId);
          const type = leaveTypes.find(t => t.id === l.type);
          return {
            Employé: emp ? `${emp.nom} ${emp.prenom}` : 'N/A',
            Type: type?.label || l.type,
            'Date début': l.dateDebut,
            'Date fin': l.dateFin,
            Jours: l.jours,
            'Motif': l.motif
          };
        });
        report.summary = [
          `Total congés approuvés: ${leaveStats.approuve}`,
          `Congés en attente: ${leaveStats.enAttente}`,
          `Total jours de congés: ${approvedLeaves.reduce((sum, l) => sum + (parseFloat(l.jours) || 0), 0)}`
        ];
        break;
        
      case 'contracts':
        report.title = 'Rapport des Types de Contrats';
        report.data = Object.entries(empStats.byContractType).map(([type, count]) => ({
          'Type contrat': type,
          'Nombre': count,
          'Pourcentage': `${((count / empStats.total) * 100).toFixed(1)}%`
        }));
        const cdiCount = empStats.byContractType['CDI'] || 0;
        const cddCount = empStats.byContractType['CDD'] || 0;
        report.summary = [
          `CDI: ${cdiCount} (${((cdiCount / empStats.total) * 100).toFixed(1)}%)`,
          `CDD: ${cddCount} (${((cddCount / empStats.total) * 100).toFixed(1)}%)`,
          `Autres: ${empStats.total - cdiCount - cddCount}`
        ];
        break;
      default:
        report.title = 'Rapport';
        report.data = [];
        report.summary = [];
        break;
    }
    
    setGeneratedReport(report);
  };

  const exportReport = () => {
    if (generatedReport) {
      exportToExcel(generatedReport.data, `${reportType}_rapport.xlsx`);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="reports-page">
      <div className="page-header">
        <h1>📈 Rapports & Statistiques</h1>
      </div>

      <div className="report-config">
        <div className="config-card">
          <h3>📊 Générateur de Rapports</h3>
          <div className="config-form">
            <div className="form-group">
              <label>Type de rapport</label>
              <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                <option value="employees">Liste des Employés</option>
                <option value="salaries">Masse Salariale</option>
                <option value="services">Répartition par Service</option>
                <option value="leaves">Rapport des Congés</option>
                <option value="contracts">Types de Contrats</option>
              </select>
            </div>
            <button className="btn-primary" onClick={generateReport}>Générer</button>
          </div>
        </div>
      </div>

      {generatedReport && (
        <div className="report-result">
          <div className="report-header">
            <h2>{generatedReport.title}</h2>
            <div className="report-actions">
              <button className="btn-secondary" onClick={exportReport}>📥 Exporter Excel</button>
              <button className="btn-secondary" onClick={() => window.print()}>🖨️ Imprimer</button>
            </div>
          </div>
          
          <div className="report-summary">
            <h4>📋 Résumé</h4>
            <ul>
              {generatedReport.summary.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          
          <div className="report-table-container">
            <table className="report-table">
              <thead>
                <tr>
                  {generatedReport.data.length > 0 && Object.keys(generatedReport.data[0]).map(key => (
                    <th key={key}>{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {generatedReport.data.map((row, i) => {
                  const keys = Object.keys(row);
                  return (
                    <tr key={i}>
                      {Object.values(row).map((val, j) => {
                        const currentKey = keys[j];
                        const isNumeric = typeof val === 'number' && 
                          currentKey !== 'Nom' && 
                          currentKey !== 'Service' && 
                          currentKey !== 'Type contrat' &&
                          currentKey !== 'Type';
                        return (
                          <td key={j}>{isNumeric ? formatCurrency(val) : val}</td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="quick-stats">
        <h3>📊 Aperçu Rapide</h3>
        <div className="quick-stats-grid">
          <div className="quick-stat-card">
            <h4>👥 Employés</h4>
            <div className="stat-row"><span>Total:</span><strong>{empStats.total}</strong></div>
            <div className="stat-row"><span>Actifs:</span><strong>{empStats.actifs}</strong></div>
            <div className="stat-row"><span>En congé:</span><strong>{empStats.conges}</strong></div>
            <div className="stat-row"><span>Âge moyen:</span><strong>{empStats.averageAge} ans</strong></div>
          </div>
          <div className="quick-stat-card">
            <h4>💰 Finance</h4>
            <div className="stat-row"><span>Salaires:</span><strong>{formatCurrency(empStats.totalSalaire)}</strong></div>
            <div className="stat-row"><span>Indemnités:</span><strong>{formatCurrency(empStats.totalIndemnites)}</strong></div>
            <div className="stat-row"><span>Masse totale:</span><strong>{formatCurrency(empStats.masseSalariale)}</strong></div>
            <div className="stat-row"><span>Moyenne:</span><strong>{formatCurrency(empStats.actifs > 0 ? empStats.masseSalariale / empStats.actifs : 0)}</strong></div>
          </div>
          <div className="quick-stat-card">
            <h4>🏖️ Congés</h4>
            <div className="stat-row"><span>En attente:</span><strong>{leaveStats.enAttente}</strong></div>
            <div className="stat-row"><span>Approuvés:</span><strong>{leaveStats.approuve}</strong></div>
            <div className="stat-row"><span>Rejetés:</span><strong>{leaveStats.rejete}</strong></div>
          </div>
          <div className="quick-stat-card">
            <h4>📁 Documents</h4>
            <div className="stat-row"><span>Total:</span><strong>{docStats.total}</strong></div>
            <div className="stat-row"><span>CIN:</span><strong>{docStats.parType?.cin || 0}</strong></div>
            <div className="stat-row"><span>Contrats:</span><strong>{docStats.parType?.contrat || 0}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
