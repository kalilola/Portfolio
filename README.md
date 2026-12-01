# Stanley — Blues & Jazz

Portfolio de Stanley : biographie, musique, vidéos et contact.

## Publier sur Netlify

1. Ouvrir https://app.netlify.com/start et choisir **Import an existing project**, puis **GitHub**.
2. Sélectionner **kalilola/Portfolio**, branche **main**.
3. La configuration est fournie par `netlify.toml` : commande `node scripts/build.mjs`, dossier publié `dist`.
4. Lancer le déploiement. Les prochains envois sur `main` mettent le site à jour automatiquement.

## Préparation locale

Avec Node.js 22 ou supérieur :

```sh
node scripts/build.mjs
```

Le dossier `dist` contient uniquement la page et ses ressources. Il peut aussi être envoyé manuellement sur Netlify Drop : https://app.netlify.com/drop.

Les enregistrements et les deux vidéos les plus volumineuses disposent de copies compressées dans `assets/`. Les originaux restent dans le dossier local et sont exclus du dépôt.

## Éléments à compléter

- La section Musique présente le répertoire du concert. Les titres suivants n'ont pas encore d'enregistrement et affichent la pastille « Titre à venir » : After the Rain, The Drowning, Le Destin du Troubadour, Midnight Rider (Blues Version), Single by Single, Nany, Leadership, Leaders of the World. Pour en rendre un écoutable, ajouter son MP3 dans `assets/audio/`, puis dans `index.html` retirer la classe `track--upcoming`, ajouter `data-src` et `data-title` sur la ligne et remplacer la pastille par la durée.
- Le formulaire de contact n'envoie pas encore de message. L'adresse email et le téléphone restent utilisables.
