import { useMemo } from 'react';
import { useEmployees } from '../contexts/EmployeesContext';
import { useLeave } from '../contexts/LeaveContext';
import { useDocuments } from '../contexts/DocumentContext';
import { useTheme } from '../contexts/ThemeContext';
import Highcharts from 'highcharts';
import Highcharts3D from 'highcharts/highcharts-3d';
import HighchartsReact from 'highcharts-react-official';

if (typeof Highcharts3D === 'function') {
  Highcharts3D(Highcharts);
} else if (Highcharts3D && typeof Highcharts3D.default === 'function') {
  Highcharts3D.default(Highcharts);
}

const Dashboard = () => {
  const { stats } = useEmployees();
  const { stats: leaveStats, leaves } = useLeave();
  const { stats: docStats } = useDocuments();
  const { theme } = useTheme();
  
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e5e7eb' : '#1f2937';
  const gridColor = isDark ? '#374151' : '#e5e7eb';
  const cardBg = isDark ? 'rgba(15, 23, 42, 0.85)' : 'transparent';

  const serviceLabels = {
    'Informatique': 'Informatique',
    'Ressources Humaines': 'RH',
    'Finance': 'Finance',
    'Marketing': 'Marketing',
    'Commercial': 'Commercial',
    'Production': 'Production',
    'Administration': 'Administration'
  };

  const statutLabels = {
    'Actif': 'En activité',
    'En congès': 'En congé',
    'Retraité': 'Retraité',
    'Détaché': 'Détaché',
    'Maladie': 'Maladie',
    'Formation': 'Formation'
  };

  const contractLabels = {
    'CDI': 'CDI',
    'CDD': 'CDD',
    'Intérim': 'Intérim',
    'Stage': 'Stage',
    'Freelance': 'Freelance',
    'Contrat saisonnier': 'Saisonnier'
  };

  const base3dOptions = useMemo(() => ({
    chart: {
      backgroundColor: cardBg,
      options3d: {
        enabled: true,
        alpha: 20,
        beta: 20,
        depth: 60,
        viewDistance: 35
      }
    },
    title: { text: null },
    credits: { enabled: false },
    legend: {
      itemStyle: { color: textColor }
    }
  }), [cardBg, textColor]);

  const statusChartOptions = useMemo(() => ({
    ...base3dOptions,
    chart: {
      ...base3dOptions.chart,
      type: 'pie'
    },
    plotOptions: {
      pie: {
        innerSize: '55%',
        depth: 40,
        dataLabels: { color: textColor }
      }
    },
    series: [{
      name: 'Statut',
      data: Object.keys(stats.byStatut).map((k, index) => ({
        name: statutLabels[k] || k,
        y: Object.values(stats.byStatut)[index]
      }))
    }]
  }), [base3dOptions, stats.byStatut, statutLabels, textColor]);

  const serviceChartOptions = useMemo(() => ({
    ...base3dOptions,
    chart: {
      ...base3dOptions.chart,
      type: 'column'
    },
    xAxis: {
      categories: Object.keys(stats.byService).map(k => serviceLabels[k] || k),
      labels: { style: { color: textColor } }
    },
    yAxis: {
      title: { text: null },
      labels: { style: { color: textColor } },
      gridLineColor: gridColor
    },
    plotOptions: {
      column: {
        depth: 25,
        colorByPoint: true
      }
    },
    series: [{
      name: 'Employés',
      data: Object.values(stats.byService)
    }]
  }), [base3dOptions, stats.byService, serviceLabels, textColor, gridColor]);

  const contractChartOptions = useMemo(() => ({
    ...base3dOptions,
    chart: {
      ...base3dOptions.chart,
      type: 'pie'
    },
    plotOptions: {
      pie: {
        innerSize: '45%',
        depth: 45,
        dataLabels: { color: textColor }
      }
    },
    series: [{
      name: 'Contrats',
      data: Object.keys(stats.byContractType).map((k, index) => ({
        name: contractLabels[k] || k,
        y: Object.values(stats.byContractType)[index]
      }))
    }]
  }), [base3dOptions, stats.byContractType, contractLabels, textColor]);

  const cityChartOptions = useMemo(() => ({
    ...base3dOptions,
    chart: {
      ...base3dOptions.chart,
      type: 'bar',
      inverted: true
    },
    xAxis: {
      categories: Object.keys(stats.byCity).slice(0, 8),
      labels: { style: { color: textColor } }
    },
    yAxis: {
      title: { text: null },
      labels: { style: { color: textColor } },
      gridLineColor: gridColor
    },
    plotOptions: {
      series: {
        depth: 25,
        colorByPoint: true
      }
    },
    series: [{
      name: 'Par ville',
      data: Object.values(stats.byCity).slice(0, 8)
    }]
  }), [base3dOptions, stats.byCity, textColor, gridColor]);

  const formatCurrency = (amount) => {
    const formatted = new Intl.NumberFormat('fr-MA', { 
      style: 'currency', 
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
    return formatted.replace('MAD', 'DH').replace('MA', 'DH');
  };

  const isLeaveActive = (leave) => {
    if (leave.statut !== 'approuve') return false;
    const now = new Date();
    const start = new Date(leave.dateDebut);
    const end = new Date(leave.dateFin);
    return now >= start && now <= end;
  };

  const activeLeavesCount = useMemo(() => {
    return leaves.filter(l => isLeaveActive(l)).length;
  }, [leaves]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>📊 Tableau de Bord</h1>
        <p>Vue d'ensemble de votre entreprise</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card kpi-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total Employés</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <span className="stat-value">{stats.actifs}</span>
            <span className="stat-label">En activité</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card warning">
          <div className="stat-icon">🏖️</div>
          <div className="stat-info">
            <span className="stat-value">{activeLeavesCount}</span>
            <span className="stat-label">En congé aujourd'hui</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card info">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <span className="stat-value">{leaveStats.enAttente}</span>
            <span className="stat-label">Demandes en attente</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card primary">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <span className="stat-value">{formatCurrency(stats.masseSalariale)}</span>
            <span className="stat-label">Masse salariale mensuelle</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card success">
          <div className="stat-icon">📁</div>
          <div className="stat-info">
            <span className="stat-value">{docStats.total}</span>
            <span className="stat-label">Documents archivés</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card info">
          <div className="stat-icon">🎂</div>
          <div className="stat-info">
            <span className="stat-value">{stats.averageAge}</span>
            <span className="stat-label">Âge moyen (ans)</span>
          </div>
        </div>
        
        <div className="stat-card kpi-card primary">
          <div className="stat-icon">🏢</div>
          <div className="stat-info">
            <span className="stat-value">{Object.keys(stats.byService).length}</span>
            <span className="stat-label">Services</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>📌 Répartition par Statut</h3>
          <div className="chart-container">
            <HighchartsReact highcharts={Highcharts} options={statusChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>👥 Employés par Service</h3>
          <div className="chart-container">
            <HighchartsReact highcharts={Highcharts} options={serviceChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>📄 Types de Contrats</h3>
          <div className="chart-container">
            <HighchartsReact highcharts={Highcharts} options={contractChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>🏙️ Répartition par Ville</h3>
          <div className="chart-container">
            <HighchartsReact highcharts={Highcharts} options={cityChartOptions} />
          </div>
        </div>
      </div>

      <div className="dashboard-summary">
        <div className="summary-card">
          <h4>💼 Masses Salariales</h4>
          <div className="summary-row">
            <span>Salaires bruts:</span>
            <strong>{formatCurrency(stats.totalSalaire)}</strong>
          </div>
          <div className="summary-row">
            <span>Indemnités:</span>
            <strong>{formatCurrency(stats.totalIndemnites)}</strong>
          </div>
          <div className="summary-row total">
            <span>Total mensuel:</span>
            <strong>{formatCurrency(stats.masseSalariale)}</strong>
          </div>
          <div className="summary-row">
            <span>Salaire moyen:</span>
            <strong>{formatCurrency(stats.actifs > 0 ? stats.masseSalariale / stats.actifs : 0)}</strong>
          </div>
        </div>

        <div className="summary-card">
          <h4>📋 Congés</h4>
          <div className="summary-row">
            <span>En attente:</span>
            <strong className="warning">{leaveStats.enAttente}</strong>
          </div>
          <div className="summary-row">
            <span>Approuvés:</span>
            <strong className="success">{leaveStats.approuve}</strong>
          </div>
          <div className="summary-row">
            <span>Rejetés:</span>
            <strong className="danger">{leaveStats.rejete}</strong>
          </div>
        </div>

        <div className="summary-card">
          <h4>🏛️ CNSS - Couverture Sociale</h4>
          <div className="summary-row">
            <span>Employés déclarés:</span>
            <strong>{stats.actifs}</strong>
          </div>
          <div className="summary-row">
            <span>Taux de couverture:</span>
            <strong>100%</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
