# Format de cours Parcours (`format_waypoint`)

Format de cours pour **Moodle 5.3** qui présente le cours comme un parcours visuel fait d'étapes :
progression, raccourci « Reprendre », mode focus, badges Moodle intégrés et apparence aux couleurs
de l'établissement.

Le nom technique est `format_waypoint`. En français, le format s'affiche « Parcours ».

## Fonctionnalités

- **Carte de progression** (React) : chaque section est une étape (terminée, en cours, disponible,
  verrouillée), reliée aux autres sur un chemin ou affichée en grille. L'apprenant peut passer d'un
  affichage à l'autre.
- **Reprendre** : un raccourci vers la prochaine activité à faire.
- **Progression** : pourcentage global, temps restant estimé (à partir de la durée de chaque étape).
- **Mode focus** : la page d'une section (`/course/section.php`) affiche ses activités une par une.
  La navigation linéaire de Moodle 5.3 prend le relais à l'intérieur des activités.
- **Suivi pour les enseignants** : taux d'achèvement de chaque étape et alerte sur les points de
  décrochage (capacité `report/progress:view`).
- **Badges intégrés** : « Premiers pas », « Mi-parcours », « Parcours terminé » et un badge par étape
  (optionnel). Ce sont de **vrais badges de cours Moodle** : Moodle les décerne lui-même quand les
  activités sont terminées, ils apparaissent dans le profil et s'exportent en Open Badges.
  Leurs critères suivent automatiquement les activités dont l'achèvement est activé.
- **Apparence** sur deux niveaux :
  - établissement (administration du site) : couleur principale, couleur du bandeau, bannière par
    défaut, autorisation de personnaliser, refus des couleurs peu contrastées (WCAG 2.2 AA),
    bannière imposée ;
  - cours : couleurs, bannière, hauteur et cadrage de la bannière.
- **Édition** : en mode édition, l'éditeur de cours standard de Moodle est utilisé, sous la bannière.
  Toutes les fonctions d'édition du cœur restent disponibles.
- **Sans JavaScript** : un rendu serveur est affiché tant que React n'est pas monté.

## Installation

1. Copiez le dossier `waypoint` dans `public/course/format/` de votre Moodle 5.3.
2. Lancez la mise à jour (`php admin/cli/upgrade.php` ou la page Notifications).
3. Réglez l'apparence dans *Administration du site › Plugins › Formats de cours › Parcours*.
4. Choisissez le format « Parcours » dans les paramètres d'un cours.

Les badges intégrés exigent que les badges et les badges de cours soient activés sur le site
(`enablebadges` et `badges_allowcoursebadges`), et que l'achèvement des activités soit activé dans le cours.

## Réglages du cours

Dans *Paramètres du cours › Format de cours* :

| Réglage | Rôle |
|---|---|
| Affichage par défaut | Carte ou grille |
| Raccourci « Reprendre » | Afficher ou non la prochaine activité |
| Mode focus | Autoriser l'ouverture d'une étape en mode focus |
| Couleur principale, couleur du bandeau | Vide = couleurs de l'établissement |
| Bannière, hauteur, cadrage | Vide = bannière de l'établissement |
| Badges intégrés | Active ou désactive tous les badges du format |
| Badge Premiers pas / Mi-parcours / Parcours terminé | Active, désactive et renomme chaque badge |
| Badges d'étape | Autorise un badge par étape (à choisir dans les paramètres de l'étape) |

Dans les paramètres de chaque étape : **durée estimée** (minutes) et **badge pour cette étape**.

Un lien « Gérer les badges du cours » mène à la gestion standard des badges pour changer l'image,
la description ou les critères. Un badge déjà décerné est verrouillé par Moodle : le format ne modifie
plus ses critères, et le désactiver conserve les badges déjà obtenus.

## Développement

### Interface React

Les sources sont dans `js/esm/src` (TypeScript + React 19), la version construite dans `js/esm/build`.
Le composant racine `@moodle/lms/format_waypoint/Pathway` est monté automatiquement par
`core/react_autoinit`. Les chaînes de langue sont résolues côté serveur et passées dans les props.

```bash
npx grunt esm                                    # construit js/esm/build
npx jest public/course/format/waypoint           # tests Jest
npx eslint --ext .ts,.tsx public/course/format/waypoint/js/esm
```

`js/esm/src/swizzle.json` indique quels composants un thème peut remplacer ou envelopper
(`./scripts/swizzle.mjs`).

### Tests PHP

```bash
php public/admin/tool/phpunit/cli/init.php
vendor/bin/phpunit --testsuite format_waypoint_testsuite

php public/admin/tool/behat/cli/init.php
vendor/bin/behat --config <behat_dataroot>/behatrun/behat/behat.yml --tags=@format_waypoint
```

### Normes de codage

Le code suit les normes de codage Moodle et passe `phpcs --standard=moodle-extra` sans erreur ni avertissement.

## Structure

```
classes/local/badge_manager.php   Badges intégrés (création, critères, activation)
classes/local/branding.php        Couleurs, contraste WCAG, bannière
classes/local/structure.php       Sections → étapes (sous-sections incluses)
classes/output/pathway.php        Données du parcours (props React + rendu serveur)
classes/output/renderer.php       Parcours en lecture, éditeur standard en édition
classes/observer.php, task/       Synchronisation des badges quand le cours change
backup/moodle2/                   Sauvegarde et restauration des liens vers les badges
js/esm/src/                       Interface React
pix/badges/                       Images des badges (SVG source et PNG utilisés par Moodle)
```

## Limites connues

- La durée estimée se règle par étape, pas par activité.
- Le pack de langue français est inclus dans le plugin. Pour une publication sur moodle.org,
  il devra passer par AMOS (seul l'anglais est accepté dans le dépôt du plugin).

## Licence

GNU GPL v3 ou ultérieure.
