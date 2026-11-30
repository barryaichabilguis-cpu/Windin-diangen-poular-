# Jangirde woɗnde — Site de formation à distance en pular (ajami harmonisé)

Plateforme d'apprentissage à distance en **pular (fulfulde)** écrit en **caractères arabes harmonisés (ajami)**.

Conçue pour les zones à connexion faible et à budget data limité :

- **Site 100 % statique** : aucun serveur, aucun framework, aucune base de données.
- **Poids total < 20 Ko** : moins qu'une seule photo. Aucune image, aucune vidéo, aucune police externe.
- **Téléchargement hors-ligne** en un clic (fichiers de 2 à 4 Ko par leçon, partageables par Bluetooth/WhatsApp).
- **Mode hors-ligne** via un service worker de 20 lignes : après activation, les visites ne consomment plus de données.
- Interface **droite-à-gauche** (`dir="rtl"`, `lang="ff-Arab"`), bilingue pular (ajami) / français.

## Structure

```
index.html              Page d'accueil + liste des leçons
guide.html              Guide d'utilisation (élèves et enseignants)
style.css               Feuille de style unique (~2 Ko)
app.js                  Mode hors-ligne (~1 Ko)
sw.js                   Service worker (~0,7 Ko)
manifest.webmanifest    Manifeste PWA minimal
lecons/
  lecon-01.html         L'alphabet pular harmonisé (أبجد پُلَرْ)
  lecon-02.html         Les salutations
  lecon-03.html         Les nombres de 1 à 10
regles-transcription.md, **labo4.html** (page publique) Règles Labo4 de transcription (référence officielle)
clavier.html            Clavier Carambolfulbhe (Keyman)
```

## Utiliser le site

Ouvrez simplement `index.html` dans un navigateur, ou servez le dossier avec n'importe quel
serveur statique (par exemple `python3 -m http.server`). Le service worker (mode hors-ligne)
nécessite un serveur — il ne s'active pas en ouvrant le fichier directement.

## Ajouter une leçon (pour les enseignants)

1. Copiez `lecons/lecon-02.html` sous un nouveau nom, par exemple `lecons/lecon-04.html`.
2. Modifiez le titre, le contenu et les exercices avec n'importe quel éditeur de texte.
3. Ajoutez un bloc « carte » pour la nouvelle leçon dans `index.html` (copiez un bloc existant).
4. Ajoutez le chemin de la leçon dans les tableaux `PAGES` de `sw.js` et `app.js`.

## Terminologie bilingue (partielle)

`terminologie.html` publie la **Terminologie bilingue de l'enseignement-apprentissage
de la lecture initiale (Pulaar-Français)** (Lecture Pour Tous, 2020, règles Labo4),
texte arabe harmonisé **tel quel** et en gras (cellules `td.ar`). Publication partielle (651 entrées sur 1 044) : le reste du document
n'est pas disponible ; la page ne sera complétée que si ces données sont retrouvées.

## Bouton « Modifier la leçon » (`edit.js`)

Les 40 leçons, ainsi que labo4.html, terminologie.html, coran.html et coran-complet.html, intègrent un bouton **✏️ Modifier** (`edit.js`, ~2,5 Ko, aucune ressource
externe) : le texte devient éditable directement dans le navigateur (y compris l'écriture
arabe harmonisée). **💾 Enregistrer la copie modifiée** télécharge une copie HTML complète ;
L'édition est **réservée à l'administrateur** : le bouton demande une connexion par
jeton GitHub (vérifiée en ligne) ; sans jeton valide, aucune modification n'est possible.
Le bouton **☁️ Publier sur le site (admin)** enregistre directement la modification
(commit sur `main`, en ligne en ~1 minute).

## Modification (désactivée temporairement)

Le bouton « Modifier » et la page d'administration sont **désactivés** à la demande du
propriétaire du site (`edit.js` neutralisé ; `admin.html` conservé mais sans lien visible).
Réactivation en une commande dès que la solution de connexion sera trouvée.

## Administration (`admin.html`) (désactivée)

Page **🔐 Administration** (lien en pied de l'accueil) : connexion avec un **jeton d'accès
personnel GitHub** (fine-grained, permission *Contenus : lecture et écriture* sur ce dépôt).
Le jeton reste dans le navigateur. Permet de modifier n'importe quel fichier, créer de
nouvelles leçons/pages ou supprimer — chaque enregistrement est un commit sur `main`,
en ligne en ~1 minute via GitHub Pages.

## Administration (`admin.html`)

Page **🔐 Administration** (lien en pied de l'accueil) : connexion avec un **jeton d'accès
personnel GitHub** (fine-grained, permission *Contenus : lecture et écriture* sur ce dépôt).
Le jeton reste dans le navigateur. Permet de modifier n'importe quel fichier, créer de
nouvelles leçons/pages ou supprimer — chaque enregistrement est un commit sur `main`,
en ligne en ~1 minute via GitHub Pages.

## Administration (`admin.html`)

Page **🔐 Administration** (lien en pied de l'accueil) : connexion avec un **jeton d'accès
personnel GitHub** (fine-grained, permission *Contenus : lecture et écriture* sur ce dépôt).
Le jeton reste dans le navigateur. Permet de modifier n'importe quel fichier, créer de
nouvelles leçons/pages ou supprimer — chaque enregistrement est un commit sur `main`,
en ligne en ~1 minute via GitHub Pages.

## Transcription

Tout le contenu en écriture arabe suit les **règles Labo4 — Pular arabique harmonisé**
fournies par le concepteur de l'alphabet : voir `regles-transcription.md, **labo4.html** (page publique)`.
Règles clés : mb = نب (jamais مب), toute voyelle portée (أَ إِ أُ أٝ إࣹ),
e s'écrit ࣹ, pas de ء final, pas de ي final sans ii/ee, police standard harmonisée
(Fulani Zain Naskh uniquement sur demande).

## Déploiement

Le dossier peut être hébergé sur n'importe quel hébergeur statique gratuit
(GitHub Pages, Netlify, etc.). Aucune configuration nécessaire.
