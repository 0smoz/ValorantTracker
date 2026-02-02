# Guide d'exécution des tests avec Docker

## Prérequis
- Docker et Docker Compose installés
- Les fichiers `.env.dev` et `.env.test` configurés

## Exécution des tests

### Option 1 : Avec docker-compose.test.yml (Recommandé)
```bash
# Lancer les tests
docker-compose -f docker-compose.test.yml up --build

# Nettoyer après les tests
docker-compose -f docker-compose.test.yml down -v
```

### Option 2 : Tests en local (sans Docker)
```bash
# Dans le dossier back/
npm test
```

## Configuration des tests

### Variables d'environnement (jest.setup.js)
Les tests utilisent automatiquement les variables d'environnement suivantes :
- `DB_HOST=postgres` (nom du service Docker)
- `DB_PORT=5432`
- `DB_NAME=valorant_tracker`
- `DB_USER=valorant_user`
- `DB_PASSWORD=ValorantTracker2024!`
- `JWT_SECRET=test-secret-key`

### Timeout des tests
- Timeout par défaut : 30 secondes (configuré dans jest.config.js)
- Les tests s'exécutent séquentiellement (`--runInBand`) pour éviter les conflits de base de données

## Structure des tests

```
back/src/__tests__/
├── functional/          # Tests fonctionnels (API end-to-end)
│   ├── auth.test.js
│   ├── favorites.test.js
│   └── health.test.js
├── integration/         # Tests d'intégration
│   └── api.test.js
└── unit/               # Tests unitaires
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── services/
    └── utils/
```

## Résolution des problèmes

### Les tests échouent avec "Connection refused"
- Vérifiez que PostgreSQL est démarré dans Docker
- Vérifiez que `DB_HOST=postgres` dans les variables d'environnement

### Les tests timeout
- Augmentez le timeout dans `jest.config.js`
- Vérifiez que la base de données répond correctement

### Les tests passent localement mais pas dans Docker
- Vérifiez les variables d'environnement dans `docker-compose.test.yml`
- Assurez-vous que le réseau Docker est correctement configuré
