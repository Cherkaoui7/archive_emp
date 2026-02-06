export const formatCurrency = (amount, useDH = true) => {
  const formatted = new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
  return useDH ? formatted.replace('MAD', 'DH').replace('MA', 'DH') : formatted;
};

export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

export const formatDateShort = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('fr-FR');
};

export const calculateAge = (dateNaiss) => {
  if (!dateNaiss) return 0;
  return new Date().getFullYear() - new Date(dateNaiss).getFullYear();
};

export const calculateSeniority = (dateEntree) => {
  if (!dateEntree) return 0;
  return new Date().getFullYear() - new Date(dateEntree).getFullYear();
};

export const isLeaveActive = (leave) => {
  if (leave.statut !== 'approuve') return false;
  const now = new Date();
  const start = new Date(leave.dateDebut);
  const end = new Date(leave.dateFin);
  return now >= start && now <= end;
};

export const validateCIN = (cin) => {
  const cinRegex = /^[A-Z]{1,2}[0-9]{5,8}$/;
  return cinRegex.test(cin.toUpperCase());
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneMAR = (phone) => {
  const phoneRegex = /^(?:6|7)[0-9]{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const truncateText = (text, maxLength = 20) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const calculateFamilyAllowance = (nombreEnfants) => {
  if (!nombreEnfants || nombreEnfants === 0) return { total: 0, details: [] };
  
  const details = [];
  let total = 0;
  
  for (let i = 0; i < nombreEnfants; i++) {
    const amount = i < 2 ? 200 : 100;
    total += amount;
    details.push({ child: i + 1, amount });
  }
  
  return { total, details };
};
