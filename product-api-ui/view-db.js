const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./db.sqlite', (err) => {
  if (err) {
    console.error('Erreur connexion:', err);
    process.exit(1);
  }
  
  console.log('\n=== DONNÉES DE LA BASE SQLITE ===\n');
  
  db.all("SELECT ID, name, category, creation_date, updated_date FROM shop_Products", (err, rows) => {
    if (err) {
      console.error('Erreur requête:', err);
    } else {
      if (rows.length === 0) {
        console.log('Aucun produit trouvé');
      } else {
        console.table(rows);
      }
    }
    db.close();
  });
});
