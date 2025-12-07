#!/usr/bin/env node
const sqlite3 = require('sqlite3').verbose();
const readline = require('readline');

const db = new sqlite3.Database('./db.sqlite', (err) => {
  if (err) {
    console.error('❌ Erreur connexion:', err.message);
    process.exit(1);
  }
  
  console.log('✅ Connecté à db.sqlite');
  console.log('Tapez vos requêtes SQL (terminez par ;)\n');
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const promptUser = () => {
    rl.question('sqlite> ', (query) => {
      if (query.toLowerCase() === 'exit' || query.toLowerCase() === 'quit') {
        console.log('Au revoir!');
        db.close();
        rl.close();
        process.exit(0);
      }

      if (query.trim()) {
        db.all(query, (err, rows) => {
          if (err) {
            console.error('❌ Erreur:', err.message);
          } else if (rows && rows.length > 0) {
            console.table(rows);
          } else {
            console.log('✅ Requête exécutée avec succès');
          }
          promptUser();
        });
      } else {
        promptUser();
      }
    });
  };

  promptUser();
});
