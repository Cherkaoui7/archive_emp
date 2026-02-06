import { createContext, useContext, useState, useEffect } from 'react';

const DocumentContext = createContext();

export const useDocuments = () => {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};

const DOCUMENT_TYPES = [
  { id: 'cin', label: 'Carte Nationale d\'Identité (CIN)', icon: '🪪' },
  { id: 'contrat', label: 'Contrat de travail', icon: '📄' },
  { id: 'cv', label: 'CV / Curriculum Vitae', icon: '📋' },
  { id: 'diplome', label: 'Diplôme / Formation', icon: '🎓' },
  { id: 'attestation', label: 'Attestation de travail', icon: '✅' },
  { id: 'fiche_paie', label: 'Fiche de paie', icon: '💰' },
  { id: 'dmc', label: 'Déclaration maladies professionnelles', icon: '🏥' },
  { id: 'assurance', label: 'Assurance maladie', icon: '🏥' },
  { id: 'rib', label: 'Relevé d\'Identité Bancaire (RIB)', icon: '🏦' },
  { id: 'photo', label: 'Photo d\'identité', icon: '📷' },
  { id: 'casier', label: 'Casier judiciaire', icon: '⚖️' },
  { id: 'autre', label: 'Autre document', icon: '📁' }
];

const INITIAL_DOCUMENTS = [
  {
    id: 1,
    employeeId: 1,
    type: 'cin',
    name: 'CIN_Mohammed_Ben_Ali.pdf',
    uploadDate: '2024-01-10',
    expiryDate: '',
    notes: ''
  },
  {
    id: 2,
    employeeId: 1,
    type: 'cv',
    name: 'CV_Mohammed_Ben_Ali.pdf',
    uploadDate: '2024-01-10',
    expiryDate: '',
    notes: 'Version mise à jour 2024'
  },
  {
    id: 3,
    employeeId: 1,
    type: 'diplome',
    name: 'Diplome_Informatique_Mohammed.pdf',
    uploadDate: '2024-01-10',
    expiryDate: '',
    notes: 'Master en ingénierie logicielle'
  },
  {
    id: 4,
    employeeId: 2,
    type: 'cin',
    name: 'CIN_Fatima_El_Fassi.pdf',
    uploadDate: '2024-01-10',
    expiryDate: '',
    notes: ''
  },
  {
    id: 5,
    employeeId: 3,
    type: 'contrat',
    name: 'Contrat_Ahmed_Ben_Moussa.pdf',
    uploadDate: '2024-01-10',
    expiryDate: '',
    notes: 'Contrat CDI signé'
  }
];

export const DocumentProvider = ({ children }) => {
  const [documents, setDocuments] = useState(() => {
    const saved = localStorage.getItem('archivepro_documents');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('archivepro_documents', JSON.stringify(INITIAL_DOCUMENTS));
    return INITIAL_DOCUMENTS;
  });

  useEffect(() => {
    localStorage.setItem('archivepro_documents', JSON.stringify(documents));
  }, [documents]);

  const addDocument = (document) => {
    const newDoc = { ...document, id: Date.now(), uploadDate: new Date().toISOString().split('T')[0] };
    setDocuments(prev => [...prev, newDoc]);
    return newDoc;
  };

  const updateDocument = (id, updatedData) => {
    setDocuments(prev => prev.map(d => d.id === id ? { ...d, ...updatedData } : d));
  };

  const deleteDocument = (id) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const getEmployeeDocuments = (employeeId) => {
    return documents.filter(d => d.employeeId === employeeId);
  };

  const getDocumentsByType = (type) => {
    return documents.filter(d => d.type === type);
  };

  const stats = {
    total: documents.length,
    parType: DOCUMENT_TYPES.reduce((acc, type) => {
      acc[type.id] = documents.filter(d => d.type === type.id).length;
      return acc;
    }, {}),
    expiringThisMonth: documents.filter(d => {
      if (!d.expiryDate) return false;
      const expiry = new Date(d.expiryDate);
      const now = new Date();
      return expiry.getMonth() === now.getMonth() && expiry.getFullYear() === now.getFullYear();
    }).length
  };

  return (
    <DocumentContext.Provider value={{
      documents,
      documentTypes: DOCUMENT_TYPES,
      addDocument,
      updateDocument,
      deleteDocument,
      getEmployeeDocuments,
      getDocumentsByType,
      stats
    }}>
      {children}
    </DocumentContext.Provider>
  );
};
