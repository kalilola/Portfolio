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

- Les fichiers `songs/Hit the road.mp3` et `songs/Hero.mp3` ne figuraient pas dans le dossier fourni. Ils peuvent être ajoutés à ces emplacements pour rendre ces deux morceaux disponibles.
- Le formulaire de contact est une démonstration et n'envoie pas encore de message. L'adresse email et le téléphone restent utilisables.
