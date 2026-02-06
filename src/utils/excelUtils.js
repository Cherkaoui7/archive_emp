import * as XLSX from 'xlsx';

export const exportToExcel = (employees, filename = 'employees.xlsx') => {
  const data = employees.map(emp => ({
    'CIN': emp.cin,
    'Nom': emp.nom,
    'Prénom': emp.prenom,
    'Service': emp.service,
    'Statut': emp.statut,
    'Date de naissance': emp.dateNaissance,
    'Email': emp.email,
    'Téléphone': emp.telephone
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Employés');
  XLSX.writeFile(wb, filename);
};

export const importFromExcel = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet);
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsArrayBuffer(file);
  });
};

export const downloadTemplate = () => {
  const template = [
    {
      'CIN': 'AB12345',
      'Nom': 'Dupont',
      'Prénom': 'Jean',
      'Service': 'IT',
      'Statut': 'Actif',
      'Date de naissance': '1985-03-15',
      'Email': 'jean.dupont@email.com',
      'Téléphone': '0612345678'
    }
  ];
  const ws = XLSX.utils.json_to_sheet(template);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Modèle');
  XLSX.writeFile(wb, 'modele_import_employes.xlsx');
};
