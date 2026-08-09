# Fil & Aiguille

Application de gestion d'atelier de couture (commandes, clients, mensurations, livraisons, réglages), synchronisée en temps réel via Supabase.

## 1. Configurer Supabase

1. Créez un compte sur [supabase.com](https://supabase.com) et créez un nouveau projet.
2. Ouvrez **SQL Editor**, collez le contenu de `schema.sql`, cliquez sur **Run**.
3. Allez dans **Project Settings → API**, copiez le **Project URL** et la clé **anon public**.
4. Ouvrez `src/supabaseClient.js` et remplacez `VOTRE_URL_SUPABASE` et `VOTRE_CLE_ANON` par ces valeurs.

## 2. Tester en local (optionnel)

```bash
npm install
npm run dev
```

Ouvre l'app sur `http://localhost:5173`.

## 3. Déployer sur Vercel

1. Poussez ce dossier sur un dépôt GitHub.
2. Créez un compte sur [vercel.com](https://vercel.com), cliquez **Add New Project**, importez le dépôt.
3. Vercel détecte automatiquement Vite/React (build command : `npm run build`, output : `dist`). Cliquez **Deploy**.
4. Vous obtenez une URL du type `https://fil-aiguille.vercel.app`.

## 4. Utilisation à deux

Le gérant et l'assistante ouvrent la même URL sur leur tablette ou téléphone. Sur le clic "Ajouter à l'écran d'accueil" du navigateur, l'app s'installe comme une icône classique.

Les commandes et les réglages sont stockés dans Supabase : toute modification faite par l'un des deux appareils apparaît chez l'autre en quelques secondes (temps réel), sans rechargement de page.

## Ce qui est déjà synchronisé

- **Commandes** (kanban Reçu / Livré)
- **Réglages** (nom de l'atelier, adresse, canal de notification, devise, téléphone, email)

## Ce qui reste local pour l'instant (prochaine étape possible)

- Liste des clients et fiches clients (mensurations, historique, notes)
- Livraisons (notifications SMS/WhatsApp)

Ces parties peuvent être branchées à Supabase de la même manière si besoin.

## Sécurité

Les politiques d'accès Supabase sont actuellement ouvertes (pas de compte utilisateur séparé gérant / assistante) — adapté à un usage interne à deux personnes de confiance. Si vous voulez des comptes séparés avec mot de passe, on peut ajouter Supabase Auth par la suite.
