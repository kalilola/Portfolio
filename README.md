# Stanley — Blues & Jazz

Portfolio de Stanley : biographie, musique, vidéos et contact.

Cette branche (`portfolio-4-titres`) est une seconde version du site, limitée à trois morceaux : A Better Blues, You're the One et Feeling Is On. Le nom de la branche date de la version à quatre titres ; il est conservé car le site Netlify y est relié. Elle est publiée par un site Netlify distinct de celui de la branche `main`.

## Publier sur Netlify

1. Ouvrir https://app.netlify.com/start et choisir **Import an existing project**, puis **GitHub**.
2. Sélectionner **kalilola/Portfolio**, branche **portfolio-4-titres**.
3. La configuration est fournie par `netlify.toml` : commande `node scripts/build.mjs`, dossier publié `dist`.
4. Lancer le déploiement. Les prochains envois sur `portfolio-4-titres` mettent le site à jour automatiquement.

## Préparation locale

Avec Node.js 22 ou supérieur :

```sh
node scripts/build.mjs
```

Le dossier `dist` contient uniquement la page et ses ressources. Il peut aussi être envoyé manuellement sur Netlify Drop : https://app.netlify.com/drop.

Les enregistrements et les deux vidéos les plus volumineuses disposent de copies compressées dans `assets/`. Les originaux restent dans le dossier local et sont exclus du dépôt.

## Éléments à compléter

- Le formulaire de contact n'envoie pas encore de message. L'adresse email et le téléphone restent utilisables.
