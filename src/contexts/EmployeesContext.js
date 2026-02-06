import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const EmployeesContext = createContext();

export const useEmployees = () => {
  const context = useContext(EmployeesContext);
  if (!context) {
    throw new Error('useEmployees must be used within an EmployeesProvider');
  }
  return context;
};

export const MOROCCAN_CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir',
  'Meknès', 'Oujda', 'Kenitra', 'Tétouan', 'Safi', 'El Jadid',
  'Nador', 'Beni Mellal', 'Khouribga', 'Mohammedia', 'Kénitra',
  'Taza', 'Essaouira', 'Errachidia', 'Ouarzazate', 'Salé'
];

export const CONTRACT_TYPES = [
  'CDI', 'CDD', 'Intérim', 'Stage', 'Freelance', 'Contrat saisonnier'
];

export const DIPLOMA_TYPES = [
  'Baccalauréat', ' DUT', ' Licence', ' Master', ' Doctorat',
  'Ingénieur', ' BTS', ' Formation professionnelle', ' Aucune'
];

export const FAMILY_SITUATIONS = [
  'Célibataire', 'Marié(e)', 'Divorcé(e)', 'Veuf(Veuve)'
];

const INITIAL_EMPLOYEES = [
  { 
    id: 1, 
    cin: 'AB12345', 
    nom: 'El Amrani', 
    prenom: 'Mohammed', 
    service: 'Informatique', 
    poste: 'Développeur Senior',
    statut: 'Actif', 
    dateNaissance: '1985-03-15', 
    lieuNaissance: 'Casablanca',
    email: 'mohammed.elamrani@email.com', 
    telephone: '0612345678',
    adresse: '123 Rue Mohammed V, Casablanca',
    ville: 'Casablanca',
    codePostal: '20000',
    cnss: '12345678',
    cinFile: null,
    contratType: 'CDI',
    dateEntree: '2020-01-15',
    dateSortie: '',
    salaire: 8500,
    indemnites: 1500,
    situationFamiliale: 'Marié(e)',
    nombreEnfants: 2,
    banque: 'Attijariwafa Bank',
    rib: '123456789012345678901234'
  },
  { 
    id: 2, 
    cin: 'CD67890', 
    nom: 'Bennis', 
    prenom: 'Fatima', 
    service: 'Ressources Humaines', 
    poste: 'Responsable RH',
    statut: 'Actif', 
    dateNaissance: '1990-07-22', 
    lieuNaissance: 'Rabat',
    email: 'fatima.bennis@email.com', 
    telephone: '0698765432',
    adresse: '456 Avenue Hassan II, Rabat',
    ville: 'Rabat',
    codePostal: '10000',
    cnss: '23456789',
    cinFile: null,
    contratType: 'CDI',
    dateEntree: '2019-03-20',
    dateSortie: '',
    salaire: 12000,
    indemnites: 2000,
    situationFamiliale: 'Célibataire',
    nombreEnfants: 0,
    banque: 'CIH Bank',
    rib: '234567890123456789012345'
  },
  { 
    id: 3, 
    cin: 'EF11223', 
    nom: 'Touimi', 
    prenom: 'Ahmed', 
    service: 'Finance', 
    poste: 'Comptable',
    statut: 'Actif', 
    dateNaissance: '1978-11-08', 
    lieuNaissance: 'Marrakech',
    email: 'ahmed.touimi@email.com', 
    telephone: '0611223344',
    adresse: '789 Boulevard Mohammed VI, Marrakech',
    ville: 'Marrakech',
    codePostal: '40000',
    cnss: '34567890',
    cinFile: null,
    contratType: 'CDI',
    dateEntree: '2018-06-01',
    dateSortie: '',
    salaire: 7500,
    indemnites: 1200,
    situationFamiliale: 'Marié(e)',
    nombreEnfants: 3,
    banque: 'BMCE Bank',
    rib: '345678901234567890123456'
  },
  { 
    id: 4, 
    cin: 'GH44556', 
    nom: 'Chakir', 
    prenom: 'Samira', 
    service: 'Marketing', 
    poste: 'Chargée de Communication',
    statut: 'Actif', 
    dateNaissance: '1995-02-28', 
    lieuNaissance: 'Tanger',
    email: 'samira.chakir@email.com', 
    telephone: '0655443322',
    adresse: '321 Rue de la Liberté, Tanger',
    ville: 'Tanger',
    codePostal: '90000',
    cnss: '45678901',
    cinFile: null,
    contratType: 'CDD',
    dateEntree: '2023-01-10',
    dateSortie: '2024-01-10',
    salaire: 6500,
    indemnites: 1000,
    situationFamiliale: 'Célibataire',
    nombreEnfants: 0,
    banque: 'Crédit du Maroc',
    rib: '456789012345678901234567'
  },
  { 
    id: 5, 
    cin: 'IJ77889', 
    nom: 'Laghrissi', 
    prenom: 'Youssef', 
    service: 'Informatique', 
    poste: 'Technicien Réseau',
    statut: 'En congès', 
    dateNaissance: '1988-09-12', 
    lieuNaissance: 'Fès',
    email: 'youssef.laghrissi@email.com', 
    telephone: '0688776655',
    adresse: '654 Place Atlas, Fès',
    ville: 'Fès',
    codePostal: '30000',
    cnss: '56789012',
    cinFile: null,
    contratType: 'CDI',
    dateEntree: '2015-04-20',
    dateSortie: '',
    salaire: 7000,
    indemnites: 1100,
    situationFamiliale: 'Marié(e)',
    nombreEnfants: 4,
    banque: 'Société Générale',
    rib: '567890123456789012345678'
  },
  { 
    id: 6, 
    cin: 'KL00112', 
    nom: 'Moumen', 
    prenom: 'Laila', 
    service: 'Finance', 
    poste: 'Contrôleur de Gestion',
    statut: 'Actif', 
    dateNaissance: '1988-04-20', 
    lieuNaissance: 'Agadir',
    email: 'laila.moumen@email.com', 
    telephone: '0644332211',
    adresse: '987 Boulevard Sidi Mohammed, Agadir',
    ville: 'Agadir',
    codePostal: '80000',
    cnss: '67890123',
    cinFile: null,
    contratType: 'CDI',
    dateEntree: '2021-09-01',
    dateSortie: '',
    salaire: 14000,
    indemnites: 2500,
    situationFamiliale: 'Marié(e)',
    nombreEnfants: 1,
    banque: 'Al Barid Bank',
    rib: '678901234567890123456789'
  },
  { 
    id: 7, 
    cin: 'MN33445', 
    nom: 'Bousfiha', 
    prenom: 'Omar', 
    service: 'Commercial', 
    poste: 'Vendeur',
    statut: 'Actif', 
    dateNaissance: '1992-12-03', 
    lieuNaissance: 'Meknès',
    email: 'omar.bousfiha@email.com', 
    telephone: '0677998877',
    adresse: '147 Rue Imam Malik, Meknès',
    ville: 'Meknès',
    codePostal: '50000',
    cnss: '78901234',
    cinFile: null,
    contratType: 'Intérim',
    dateEntree: '2023-06-15',
    dateSortie: '2024-06-15',
    salaire: 5000,
    indemnites: 800,
    situationFamiliale: 'Célibataire',
    nombreEnfants: 0,
    banque: 'Poste Cash',
    rib: '789012345678901234567890'
  },
  { 
    id: 8, 
    cin: 'OP66778', 
    nom: 'Fennane', 
    prenom: 'Nadia', 
    service: 'Marketing', 
    poste: 'Community Manager',
    statut: 'Actif', 
    dateNaissance: '1997-06-18', 
    lieuNaissance: 'Oujda',
    email: 'nadia.fennane@email.com', 
    telephone: '0633445566',
    adresse: '258 Avenue Lieutenant-Colonel, Oujda',
    ville: 'Oujda',
    codePostal: '60000',
    cnss: '89012345',
    cinFile: null,
    contratType: 'Stage',
    dateEntree: '2024-01-08',
    dateSortie: '2024-07-08',
    salaire: 3000,
    indemnites: 0,
    situationFamiliale: 'Célibataire',
    nombreEnfants: 0,
    banque: 'CIH Bank',
    rib: '890123456789012345678901'
  },
];

export const EmployeesProvider = ({ children }) => {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('archivepro_employees');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('archivepro_employees', JSON.stringify(INITIAL_EMPLOYEES));
    return INITIAL_EMPLOYEES;
  });

  useEffect(() => {
    localStorage.setItem('archivepro_employees', JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    const newEmployee = { ...employee, id: Date.now() };
    setEmployees(prev => [...prev, newEmployee]);
    return newEmployee;
  };

  const updateEmployee = (id, updatedData) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, ...updatedData } : emp));
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const deleteEmployees = (ids) => {
    setEmployees(prev => prev.filter(emp => !ids.includes(emp.id)));
  };

  const bulkUpdateStatus = (ids, statut) => {
    setEmployees(prev => prev.map(emp => ids.includes(emp.id) ? { ...emp, statut } : emp));
  };

  const bulkUpdateService = (ids, service) => {
    setEmployees(prev => prev.map(emp => ids.includes(emp.id) ? { ...emp, service } : emp));
  };

  const importEmployees = (newEmployees) => {
    const currentCins = new Set(employees.map(e => e.cin));
    const uniqueEmployees = newEmployees.filter(e => !currentCins.has(e.CIN || e.cin));
    const mappedEmployees = uniqueEmployees.map((e, index) => ({
      id: Date.now() + index,
      cin: e.CIN || e.cin || '',
      nom: e.Nom || e.nom || '',
      prenom: e.Prénom || e.prenom || '',
      service: e.Service || e.service || 'Informatique',
      poste: e.Poste || e.poste || '',
      statut: e.Statut || e.statut || 'Actif',
      dateNaissance: e['Date de naissance'] || e.dateNaissance || '',
      lieuNaissance: e['Lieu de naissance'] || e.lieuNaissance || '',
      email: e.Email || e.email || '',
      telephone: e.Téléphone || e.telephone || '',
      adresse: e.Adresse || e.adresse || '',
      ville: e.Ville || e.ville || 'Casablanca',
      codePostal: e['Code postal'] || e.codePostal || '',
      cnss: e.CNSS || e.cnss || '',
      contratType: e['Type contrat'] || e.contratType || 'CDI',
      dateEntree: e['Date entrée'] || e.dateEntree || '',
      dateSortie: e['Date sortie'] || e.dateSortie || '',
      salaire: parseFloat(e.Salaire || e.salaire) || 0,
      indemnites: parseFloat(e.Indemnités || e.indemnites) || 0,
      situationFamiliale: e['Situation familiale'] || e.situationFamiliale || 'Célibataire',
      nombreEnfants: parseInt(e['Nombre enfants'] || e.nombreEnfants) || 0,
      banque: e.Banque || e.banque || '',
      rib: e.RIB || e.rib || ''
    }));
    setEmployees(prev => [...prev, ...mappedEmployees]);
    return { imported: mappedEmployees.length, duplicates: newEmployees.length - mappedEmployees.length };
  };

  const stats = useMemo(() => {
    const activeEmployees = employees.filter(e => e.statut === 'Actif');
    const byService = employees.reduce((acc, emp) => {
      acc[emp.service] = (acc[emp.service] || 0) + 1;
      return acc;
    }, {});
    const byStatut = employees.reduce((acc, emp) => {
      acc[emp.statut] = (acc[emp.statut] || 0) + 1;
      return acc;
    }, {});
    const byContractType = employees.reduce((acc, emp) => {
      acc[emp.contratType] = (acc[emp.contratType] || 0) + 1;
      return acc;
    }, {});
    const byCity = employees.reduce((acc, emp) => {
      acc[emp.ville] = (acc[emp.ville] || 0) + 1;
      return acc;
    }, {});
    
    const totalSalaire = activeEmployees.reduce((sum, emp) => sum + (parseFloat(emp.salaire) || 0), 0);
    const totalIndemnites = activeEmployees.reduce((sum, emp) => sum + (parseFloat(emp.indemnites) || 0), 0);
    
    const averageAge = employees.length > 0
      ? Math.round(employees.reduce((sum, emp) => {
          const age = new Date().getFullYear() - new Date(emp.dateNaissance).getFullYear();
          return sum + age;
        }, 0) / employees.length)
      : 0;

    return {
      total: employees.length,
      actifs: activeEmployees.length,
      conges: employees.filter(e => e.statut === 'En congès').length,
      totalSalaire,
      totalIndemnites,
      masseSalariale: totalSalaire + totalIndemnites,
      averageAge,
      byService,
      byStatut,
      byContractType,
      byCity
    };
  }, [employees]);

  return (
    <EmployeesContext.Provider value={{
      employees,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      deleteEmployees,
      bulkUpdateStatus,
      bulkUpdateService,
      importEmployees,
      stats
    }}>
      {children}
    </EmployeesContext.Provider>
  );
};
