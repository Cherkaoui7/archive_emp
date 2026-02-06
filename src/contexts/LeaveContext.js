import { createContext, useContext, useState, useEffect } from 'react';

const LeaveContext = createContext();

export const useLeave = () => {
  const context = useContext(LeaveContext);
  if (!context) {
    throw new Error('useLeave must be used within a LeaveProvider');
  }
  return context;
};

const LEAVE_TYPES = [
  { id: 'conge_paye', label: 'Congé payé', color: '#10b981', daysPerYear: 26 },
  { id: 'conge_sans_solde', label: 'Congé sans solde', color: '#6b7280', daysPerYear: 0 },
  { id: 'maladie', label: 'Maladie', color: '#ef4444', daysPerYear: 0 },
  { id: 'maternite', label: 'Maternité', color: '#ec4899', daysPerYear: 0 },
  { id: 'paternite', label: 'Paternité', color: '#3b82f6', daysPerYear: 0 },
  { id: 'formation', label: 'Formation', color: '#8b5cf6', daysPerYear: 0 },
  { id: 'mission', label: 'Mission', color: '#f59e0b', daysPerYear: 0 }
];

const INITIAL_LEAVES = [
  {
    id: 1,
    employeeId: 5,
    type: 'conge_paye',
    dateDebut: '2025-02-01',
    dateFin: '2025-02-10',
    jours: 8,
    motif: 'Vacances familiales',
    statut: 'approuve',
    dateDemande: '2025-01-15',
    validePar: 'Fatima Bennis'
  },
  {
    id: 2,
    employeeId: 4,
    type: 'maladie',
    dateDebut: '2025-01-20',
    dateFin: '2025-01-22',
    jours: 3,
    motif: 'Grippe',
    statut: 'approuve',
    dateDemande: '2025-01-20',
    validePar: 'Mohammed El Amrani'
  },
  {
    id: 3,
    employeeId: 1,
    type: 'conge_paye',
    dateDebut: '2025-02-15',
    dateFin: '2025-02-20',
    jours: 4,
    motif: ' Affaires personnelles',
    statut: 'en_attente',
    dateDemande: '2025-02-01',
    validePar: ''
  }
];

export const LeaveProvider = ({ children }) => {
  const [leaves, setLeaves] = useState(() => {
    const saved = localStorage.getItem('archivepro_leaves');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('archivepro_leaves', JSON.stringify(INITIAL_LEAVES));
    return INITIAL_LEAVES;
  });

  useEffect(() => {
    localStorage.setItem('archivepro_leaves', JSON.stringify(leaves));
  }, [leaves]);

  const addLeave = (leave) => {
    const newLeave = { ...leave, id: Date.now(), statut: 'en_attente', dateDemande: new Date().toISOString().split('T')[0] };
    setLeaves(prev => [...prev, newLeave]);
    return newLeave;
  };

  const updateLeave = (id, updatedData) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, ...updatedData } : l));
  };

  const deleteLeave = (id) => {
    setLeaves(prev => prev.filter(l => l.id !== id));
  };

  const approveLeave = (id, validePar) => {
    updateLeave(id, { statut: 'approuve', validePar });
  };

  const rejectLeave = (id, validePar, motifRejet) => {
    updateLeave(id, { statut: 'rejete', validePar, motifRejet });
  };

  const getEmployeeLeaves = (employeeId) => {
    return leaves.filter(l => l.employeeId === employeeId);
  };

  const getLeaveBalance = (employeeId, year = new Date().getFullYear()) => {
    const employeeLeaves = leaves.filter(l => 
      l.employeeId === employeeId && 
      l.type === 'conge_paye' &&
      new Date(l.dateDebut).getFullYear() === year &&
      l.statut === 'approuve'
    );
    const totalTaken = employeeLeaves.reduce((sum, l) => sum + (parseFloat(l.jours) || 0), 0);
    const annualEntitlement = 26;
    return {
      taken: totalTaken,
      remaining: annualEntitlement - totalTaken,
      entitlement: annualEntitlement
    };
  };

  const stats = {
    total: leaves.length,
    enAttente: leaves.filter(l => l.statut === 'en_attente').length,
    approuve: leaves.filter(l => l.statut === 'approuve').length,
    rejete: leaves.filter(l => l.statut === 'rejete').length,
    parType: LEAVE_TYPES.reduce((acc, type) => {
      acc[type.id] = leaves.filter(l => l.type === type.id && l.statut === 'approuve').length;
      return acc;
    }, {})
  };

  return (
    <LeaveContext.Provider value={{
      leaves,
      leaveTypes: LEAVE_TYPES,
      addLeave,
      updateLeave,
      deleteLeave,
      approveLeave,
      rejectLeave,
      getEmployeeLeaves,
      getLeaveBalance,
      stats
    }}>
      {children}
    </LeaveContext.Provider>
  );
};
