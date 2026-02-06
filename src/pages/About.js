const About = () => {
  return (
    <div className="about">
      <div className="page-header">
        <h1>ℹ️ À propos</h1>
      </div>

      <div className="about-card">
        <div className="about-header">
          <h2>📁 ArchivePro v2.0</h2>
          <p>Gestion d'Employés</p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h3>Description</h3>
            <p>
              ArchivePro est une application web progressive et moderne de gestion d'employés, 
              conçue pour les départements RH et les petites/moyennes entreprises. 
              C'est une solution complète pour gérer les dossiers des employés avec des 
              fonctionnalités avancées et la capacité de fonctionner hors ligne.
            </p>
          </section>

          <section className="about-section">
            <h3>Fonctionnalités</h3>
            <ul>
              <li>✅ Gestion complète des employés (CRUD)</li>
              <li>🔍 Recherche et filtrage avancés</li>
              <li>📊 Visualisations et statistiques en temps réel</li>
              <li>🌓 Mode sombre/clair</li>
              <li>📱 Design entièrement réactif</li>
              <li>🔐 Système d'authentification</li>
              <li>✅ Opérations en masse</li>
              <li>📁 Import/Export Excel</li>
              <li>🔄 Fonctionnalité hors ligne (PWA)</li>
            </ul>
          </section>

          <section className="about-section">
            <h3>Technologies</h3>
            <ul>
              <li><strong>Frontend:</strong> React 19</li>
              <li><strong>State Management:</strong> React Context</li>
              <li><strong>Styling:</strong> CSS3 avec Variables</li>
              <li><strong>Charts:</strong> Chart.js</li>
              <li><strong>Excel:</strong> SheetJS (xlsx)</li>
              <li><strong>PWA:</strong> Service Worker, Manifest</li>
            </ul>
          </section>

          <section className="about-section">
            <h3>Crédits</h3>
            <p>Développé avec ❤️ utilisant React</p>
            <p>Version: 2.0.0</p>
            <p>Date: Février 2026</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
