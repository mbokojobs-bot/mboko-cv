# mboko CV

mboko CV propose un éditeur de CV, une galerie de modèles et un checkout hébergé par SasPay.

## Démarrer

Utilisez Node.js 24 LTS ou plus récent.

```sh
npm install
npm run dev
npm test
npm run build
npm start
```

Vite sert l’interface et l’API de développement sur `http://localhost:5173`. Sans clés, seul Vite permet de simuler un achat fictif. Le serveur de production sert le contenu de `dist/` et l’API à la même adresse.

## Connecter SasPay

1. Ouvrez le tableau de bord SasPay et basculez sur Sandbox. Créez le compte dédié au sandbox et générez une clé d’API autorisée pour les encaissements (Payin). [Guide sandbox](https://docs.saspay.me/sandbox)
2. Copiez `.env.example` vers `.env.local` si le fichier n’existe pas. Gardez `SASPAY_MODE=sandbox` et renseignez `SASPAY_API_KEY` avec la clé Payin de test. Le fichier reste en local. Le checkout hébergé utilise la clé côté serveur. [API du checkout](https://docs.saspay.me/api-reference/payments/checkout-create)
3. Pour un premier essai local, gardez `SASPAY_APP_ORIGIN` sur l’adresse locale de Vite, laissez `SASPAY_WEBHOOK_SECRET` vide et redémarrez `npm run dev`. Avec un compte mboko CV de test, sélectionnez **Bénin**, ouvrez le paiement et choisissez MTN sur la page SasPay si cet opérateur est disponible. Le numéro de simulation `0197234560` correspond à un succès. Revenez sur mboko CV et vérifiez la confirmation et le crédit. mboko CV interroge SasPay pour confirmer la commande. [Scénarios sandbox](https://docs.saspay.me/sandbox)
4. Pour recevoir les webhooks, donnez au serveur une origine publique HTTPS et utilisez-la pour `SASPAY_APP_ORIGIN`. Dans SasPay, abonnez `https://votre-domaine/api/payments/webhook` aux événements `transaction.success`, `transaction.failed` et `transaction.cancelled`. Copiez le secret de signature de cette destination dans la configuration serveur. [Webhooks SasPay](https://docs.saspay.me/api-reference/webhooks)
5. Utilisez les données de test SasPay pour vérifier un succès, un échec, un solde insuffisant et un paiement en attente. Pour vérifier l’échec, consultez aussi le checkout hébergé, où SasPay affiche le bouton de reprise. Vérifiez les moyens de paiement et devises pour chaque pays à activer.
6. Dans les paramètres de frais du compte marchand, choisissez la déduction des frais sur le montant reversé au marchand et autorisez le choix du mode de frais par l’API. mboko CV demande `DEDUCTED` et vérifie la réponse de création de session. Contrôlez aussi le total affiché après avoir sélectionné chaque moyen de paiement avant d’activer les encaissements réels. En sandbox, le checkout hébergé a affiché des frais supplémentaires pour Orange et MTN au Cameroun, ainsi que pour MTN au Bénin, malgré le mode `DEDUCTED` renvoyé par l’API. [Options du checkout](https://docs.saspay.me/api-reference/payments/checkout-create)

Pour publier avec paiement, hébergez le serveur Node derrière un proxy HTTPS et gardez SQLite sur un volume persistant. Le chemin par défaut est `var/moncv-sandbox.sqlite`, ou `var/moncv-live.sqlite` en production. `SASPAY_DB_PATH`, `HOST` et `PORT` peuvent être configurés côté serveur. Séparez les fichiers SQLite des deux environnements. Une publication statique du seul dossier `dist/` ne sert pas les routes API. Pour encaisser après validation sandbox, configurez `SASPAY_MODE=live` et les secrets du compte live.

## Commandes et données

- `POST /api/payments/create-payment-intent` crée ou reprend une commande authentifiée. Le serveur fixe le prix et la devise à partir de l’offre et du pays. SQLite empêche une deuxième création simultanée pour la même offre et le même compte.
- `GET /api/payments/:id` vérifie une commande du compte connecté. Le retour après checkout déclenche cette vérification. Même quand le navigateur est fermé, le serveur vérifie périodiquement les commandes en attente.
- `POST /api/payments/webhook` vérifie la signature sur le corps brut, contrôle l’horodatage et déduplique les notifications. Le statut retourné par l’API SasPay déclenche l’attribution des crédits ou de l’offre Pro dans la même transaction SQLite que la confirmation.
- Les comptes, achats, crédits et déblocages payants persistent côté serveur. Les comptes fictifs du mode démo sont propres au navigateur et ne sont pas importés dans le serveur.
- Les CV et brouillons restent dans le navigateur. L’export PDF utilise la fonction d’impression de celui-ci. La rédaction assistée utilise des règles locales. SasPay collecte directement les données de paiement sur sa page hébergée.
- `npm test` vérifie le backend avec des réponses SasPay simulées. Le checkout réel, les moyens de paiement, les scénarios 3DS et la réception des notifications nécessitent une validation sur le compte sandbox.
