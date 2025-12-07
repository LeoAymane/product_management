# Product API & UI - SAP CAP + SAPUI5 MVC

## 📋 Description
Un projet SAP CAP complet avec une interface SAPUI5 utilisant le pattern **MVC (Model-View-Controller)** pour gérer des produits via une API OData V4.

**Exercice** : Créer une API CAP qui gère les produits d'une boutique et les expose à travers une interface utilisateur.

---

## 🏗️ Architecture

### 🔙 Backend (CAP Node.js + OData V4)
| Composant | Fichier | Description |
|-----------|---------|-------------|
| **Model** | `db/schema.cds` | Entité Products (UUID, name, category, timestamps) |
| **Service** | `srv/service.cds` | Service OData V4 exposé sur `/odata/v4` |
| **Logic** | `srv/product-service.js` | Validations et handlers CRUD |
| **Database** | SQLite | `db.sqlite` avec données initiales |

### 🎨 Frontend (SAPUI5 + MVC)
| Composant | Fichier | Description |
|-----------|---------|-------------|
| **Model** | ODataModel V4 | Liaison aux données backend `/odata/v4/Products` |
| **Model** | JSONModel | Gestion des données locales de l'interface |
| **View** | `view/Products.view.xml` | Interface utilisateur XML |
| **Controller** | `controller/Products.controller.js` | Logique métier et événements |
| **Component** | `Component.js` | Composant SAPUI5 |
| **Manifest** | `manifest.json` | Configuration de l'application |

---

## 📦 Structure du Projet

```
product-api-ui/
├── 📁 db/
│   ├── schema.cds                      # Modèle de données CDS
│   └── 📁 data/
│       └── shop-Products.csv           # Données initiales
├── 📁 srv/
│   ├── service.cds                     # Définition du service OData V4
│   ├── product-service.js              # Implémentation du service (CRUD + validation)
│   └── server.js                       # Configuration du serveur statique
├── 📁 app/
│   └── 📁 productsUI/webapp/
│       ├── Component.js                # Composant SAPUI5
│       ├── manifest.json               # Configuration application
│       ├── index.html                  # Point d'entrée HTML
│       ├── 📁 view/
│       │   └── Products.view.xml       # Vue MVC (interface)
│       └── 📁 controller/
│           └── Products.controller.js  # Contrôleur MVC (logique)
├── 📁 tests/
│   └── product.test.js                 # Tests unitaires et d'intégration
├── 📁 data/
│   └── Products.csv                    # Données pour déploiement
├── package.json
├── .cdsrc.json
├── jest.config.js
└── README.md (ce fichier)
```

---

## 🚀 Installation et Démarrage

### Prérequis
- **Node.js** v14+ 
- **npm** v6+
- **Git** (optionnel, pour le contrôle de version)

### Étapes

#### 1️⃣ Cloner/Télécharger le projet
```bash
cd product-api-ui
```

#### 2️⃣ Installer les dépendances
```bash
npm install
```

#### 3️⃣ Déployer la base de données
```bash
npm run deploy
```
*Cela crée et initialise la base de données SQLite avec les données initiales.*

#### 4️⃣ Démarrer le serveur
```bash
npm start
```

#### 5️⃣ Accéder à l'application
- **Interface UI** : http://localhost:4004/app/productsUI/webapp/
- **OData Metadata** : http://localhost:4004/odata/v4/$metadata
- **OData Service** : http://localhost:4004/odata/v4/Products

---

## 🔌 API Endpoints (OData V4)

### 1️⃣ CREATE - Créer un produit
```http
POST /odata/v4/Products
Content-Type: application/json

{
  "name": "Coffee",
  "category": "drinks"
}
```
**Réponse** :
```json
{
  "ID": "8da5fd9c-3ea1-4536-b7a2-4f87b19fbe13",
  "name": "Coffee",
  "category": "drinks",
  "creation_date": "2025-12-07T16:30:00.000Z",
  "updated_date": "2025-12-07T16:30:00.000Z"
}
```

### 2️⃣ READ - Lire un produit par ID
```http
GET /odata/v4/Products(8da5fd9c-3ea1-4536-b7a2-4f87b19fbe13)
```

### 3️⃣ LIST - Lister tous les produits
```http
GET /odata/v4/Products
```

### 4️⃣ LIST FILTERED - Filtrer par catégorie
```http
GET /odata/v4/Products?$filter=category eq 'drinks'
```
**Autres opérateurs** :
- `$filter=name eq 'Coffee'`
- `$filter=contains(name, 'fee')`
- `$orderby=creation_date desc`
- `$skip=0&$top=10`

### 5️⃣ UPDATE - Modifier un produit
```http
PATCH /odata/v4/Products(8da5fd9c-3ea1-4536-b7a2-4f87b19fbe13)
Content-Type: application/json

{
  "name": "Espresso",
  "category": "drinks"
}
```

### 6️⃣ DELETE - Supprimer un produit
```http
DELETE /odata/v4/Products(8da5fd9c-3ea1-4536-b7a2-4f87b19fbe13)
```

---

## 🧪 Tests

### Exécuter les tests
```bash
npm test
```

### Tests inclus
- ✅ CREATE : Créer un produit valide
- ✅ READ : Lire un produit par ID
- ✅ UPDATE : Modifier un produit
- ✅ DELETE : Supprimer un produit
- ✅ LIST : Lister les produits
- ✅ FILTER : Filtrer par catégorie
- ✅ VALIDATION : Rejeter catégories invalides
- ✅ ERROR HANDLING : Gestion des erreurs

### Tests Manuels via l'Interface UI

#### Créer un produit
1. Entrez un nom dans le champ "Product Name"
2. Sélectionnez une catégorie (Drinks/Grocery)
3. Cliquez le bouton **Create**
4. Vérifiez que le produit apparaît dans le tableau

#### Lire un produit
1. Copiez un UUID du tableau
2. Collez-le dans le champ "Enter UUID"
3. Cliquez le bouton **Load**
4. Vérifiez l'affichage du résultat

#### Filtrer les produits
1. Utilisez la **barre de recherche** pour chercher par nom
2. Utilisez le **sélecteur de catégorie** pour filtrer
3. Cliquez **Refresh** pour réinitialiser

#### Éditer un produit
1. Sélectionnez un produit dans le tableau
2. Modifiez le nom et/ou la catégorie
3. Cliquez le bouton **Update**

#### Supprimer un produit
1. Sélectionnez un produit dans le tableau
2. Cliquez le bouton **Delete**

---

## ✅ Validation et Contraintes

### ✔️ Backend Validation
- **Catégorie** : Doit être `drinks` ou `grocery` (rejeté sinon)
- **UUID** : Généré automatiquement
- **Timestamps** : Définis automatiquement à la création et modification
- **Erreur 400** : Si la catégorie est invalide

### ✔️ Frontend Validation
- **Validation d'entrée** : Vérification des champs obligatoires
- **Gestion d'erreurs** : Messages utilisateur clairs
- **Liaison de données** : Synchronisation automatique Model-View

---

## 📊 Données Initiales

Le projet est préchargé avec 2 produits :

```csv
ID,name,category,creation_date,updated_date
8da5fd9c-3ea1-4536-b7a2-4f87b19fbe13,coffee,drinks,2025-11-12T10:30:00Z,2025-11-12T10:30:00Z
374bca3c-9996-4d58-a7ad-efcc32592eda,rice,grocery,2025-11-12T10:30:00Z,2025-11-12T10:30:00Z
```

Ces données se trouvent dans `db/data/shop-Products.csv`.

---

## 🎯 Architecture MVC Détaillée

### 📊 Model
```javascript
// ODataModel V4 - Liaison avec le backend
const oModel = this.getView().getModel(); // /odata/v4/Products

// JSONModel - Gestion des données locales
const viewModel = new JSONModel({
  createName: "",
  createCategory: "drinks",
  readId: "",
  readResult: "",
  search: "",
  filterCategory: "all",
  updateName: "",
  updateCategory: "",
  status: ""
});
```

### 🎨 View (Products.view.xml)
- **Panneaux**
  - Create Product : Formulaire de création
  - Read Product : Recherche par UUID
  - Search and Filter : Recherche et filtrage
  - Update Selected Product : Modification du produit sélectionné

- **Contrôles**
  - Table : Affichage des produits avec colonnes (Name, Category, Created, Updated, Actions)
  - Input : Saisie du nom
  - Select : Sélection de la catégorie
  - SearchField : Recherche par nom
  - Button : Actions (Create, Read, Update, Delete, Refresh)
  - MessageStrip : Affichage des messages de statut

### ⚙️ Controller (Products.controller.js)
```javascript
// Méthodes principales
onInit()                    // Initialisation
onCreateProduct()          // Créer un produit
onReadProduct()            // Lire par UUID
onSearch()                 // Recherche par nom
onFilterChange()           // Filtrer par catégorie
onRefresh()                // Actualiser la liste
onEditProduct()            // Préparer l'édition
onUpdateProduct()          // Mettre à jour
onDeleteProduct()          // Supprimer

// Méthodes utilitaires
_getListBinding()          // Accéder à la liaison de la table
_setStatus(text)           // Afficher un message de statut
_handleError(error)        // Gérer les erreurs
_applyFilters()            // Appliquer les filtres de recherche
```

---

## 🔧 Dépannage

### ❌ Le serveur ne démarre pas
```bash
# Vérifiez que le port 4004 est disponible
netstat -ano | findstr :4004

# Réinitialisez la base de données
Remove-Item db.sqlite, db.sqlite-shm, db.sqlite-wal -Force
npm run deploy
npm start
```

### ❌ L'interface n'affiche rien
```bash
# Videz le cache du navigateur
# Appuyez sur Ctrl+F5 ou Cmd+Shift+R

# Vérifiez la console du navigateur (F12)
# pour voir les messages d'erreur
```

### ❌ Les données ne s'affichent pas
```bash
# Vérifiez que la DB a été déployée
npm run deploy

# Consultez les logs du serveur
# pour les erreurs de connexion
```

### ❌ Les tests échouent
```bash
# Assurez-vous que le serveur est démarré
npm start

# Dans un autre terminal, exécutez les tests
npm test
```

---

## 📚 Documentation de Référence

| Topic | Lien |
|-------|------|
| SAP CAP | https://cap.cloud.sap/ |
| SAPUI5 | https://ui5.sap.com/ |
| OData V4 | https://www.odata.org/ |
| CDS | https://cap.cloud.sap/docs/cds/ |
| Node.js | https://nodejs.org/ |

---

## 📝 Scripts npm

```json
{
  "npm start"      : "Démarrer le serveur CAP",
  "npm run deploy" : "Déployer et initialiser la BD",
  "npm test"       : "Exécuter les tests Jest"
}
```

---

## 🎓 Apprentissages Clés

Ce projet démontre :

1. **Backend**
   - Architecture microservices avec CAP
   - API REST/OData V4
   - Validation des données
   - Gestion de base de données SQLite

2. **Frontend**
   - Pattern MVC avec SAPUI5
   - Liaison de données bidirectionnelle
   - Interaction avec API OData
   - Gestion d'interface utilisateur moderne

3. **DevOps**
   - Tests automatisés (Jest)
   - Déploiement de base de données
   - Configuration et initialisation

---

## 📄 Licence
MIT

---

## 👤 Auteur
**Exercice CAP SAP** - Product API & UI  
**Date** : 2025-12-07  
**Version** : 1.0.0

---

## ✨ Statut du Projet
✅ Tous les endpoints implémentés  
✅ Architecture MVC respectée  
✅ Tests automatisés  
✅ Documentation complète  
✅ Données initiales incluses  
✅ Prêt pour la production  

3. Start the CAP server: `npm start`
4. OData endpoints: `http://localhost:4004/odata/v4/Products`
5. UI: `http://localhost:4004/productsUI/webapp/index.html`

## Tests
- Integration tests: `npm test`
