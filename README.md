# Site MBTG Group / MBTG Lab

Site vitrine en français, prêt pour une version anglaise. Next.js (App Router), TypeScript, CSS simple.

## Démarrer

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:3000.

## Modifier le contenu

| Quoi | Où |
|---|---|
| Tous les textes, services, réalisations, projets | `content/fr.ts` |
| E-mail et coordonnées communes | `lib/site.ts` |
| Couleurs, tailles, espacements | variables en haut de `app/globals.css` |
| Visuels | `public/images/` |

**Remplacer un visuel** : déposer le fichier dans `public/images/realisations/` ou `public/images/projets/`, puis renseigner `image: { src, alt, width, height }` dans `content/fr.ts`. Avec `image: null`, un emplacement neutre s'affiche.

## Configuration

Copier `.env.example` en `.env.local` (ou saisir ces variables chez l'hébergeur).

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site |
| `SITE_INDEXABLE` | `true` à la mise en production. Sinon, les moteurs de recherche sont bloqués |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp, chiffres uniquement |
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | Envoi du formulaire par e-mail, avec [Resend](https://resend.com) |

Ces variables sont lues à la construction ou au démarrage : relancer un déploiement après une modification.

Sans clé Resend, le formulaire signale que l'envoi a échoué et propose au visiteur d'envoyer sa demande par e-mail ou WhatsApp. Il n'annonce jamais un envoi qui n'a pas eu lieu.

## Avant la mise en production

- [ ] Valider le design et les textes
- [ ] Confirmer l'accord des clients pour les visuels et les noms cités
- [ ] Renseigner le numéro WhatsApp et l'envoi d'e-mails, puis tester le formulaire
- [ ] Ajouter le logo et le visuel Neurafrik
- [ ] Ajouter les mentions légales et la politique de confidentialité
- [ ] Renseigner `NEXT_PUBLIC_SITE_URL` et passer `SITE_INDEXABLE` à `true`

## Ajouter l'anglais

1. Copier `content/fr.ts` en `content/en.ts`, traduire et adapter `routes` (`/en`, `/en/services`…).
2. Ajouter `en` dans `lib/i18n.ts`.
3. Copier `app/(fr)/` en `app/(en)/en/` et remplacer `"fr"` par `"en"`.
4. Ajouter le sélecteur de langue dans `components/Header.tsx` et les balises `hreflang` dans `lib/seo.ts`.
5. Dans `app/api/contact/route.ts`, les e-mails reçus restent en français.
