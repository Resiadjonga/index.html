# Déploiement Vercel — Cartes Kinsuka Pêcheurs

## Fichiers à déposer dans le dépôt GitHub

- `index.html`
- `qr-cover.png`
- `api/card.js`
- `api/save.js`
- `package.json`
- `vercel.json`

Gardez le dossier `api` et ses deux fichiers à la racine du dépôt, au même niveau que `index.html`.

## Connecter le stockage PDF

1. Ouvrez le projet dans Vercel.
2. Ouvrez **Storage**, puis créez un stockage **Blob** avec accès **Public**. Le PDF doit être lisible par les téléphones qui scannent le QR.
3. Connectez ce stockage au projet et ajoutez `BLOB_READ_WRITE_TOKEN` aux variables d’environnement du projet.
4. Redéployez le projet depuis Vercel.

## Utilisation

Après le redéploiement, enregistrez une carte depuis l’application. Elle est conservée dans le navigateur et son PDF est envoyé au stockage Vercel. Le QR imprimé sur le recto ouvre alors ce PDF.

Les cartes déjà enregistrées dans un ancien déploiement ne sont pas publiées automatiquement : ouvrez chaque fiche, enregistrez-la à nouveau après la mise à jour, puis attendez le message « PDF prêt ».

Toute personne ayant le QR ou son lien pourra consulter le PDF. Ne mettez dans la carte que les informations que vous souhaitez rendre accessibles ainsi.
