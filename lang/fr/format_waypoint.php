<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * French strings for the Waypoint course format.
 *
 * @package    format_waypoint
 * @category   string
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['accentcolor'] = 'Couleur principale';
$string['accentcolor_help'] = 'Couleur des boutons, des barres de progression et de l\'étape en cours, au format #RRGGBB. Laissez vide pour utiliser la couleur de l\'établissement.';
$string['badgecustomname'] = 'Nom du badge : {$a}';
$string['badgedefaultname_finisher'] = 'Parcours terminé';
$string['badgedefaultname_firststep'] = 'Premiers pas';
$string['badgedefaultname_halfway'] = 'Mi-parcours';
$string['badgedefaultname_part'] = 'Partie réussie : {$a}';
$string['badgedefaultname_step'] = 'Étape réussie : {$a}';
$string['badgedescription_finisher'] = 'Décerné pour avoir terminé toutes les activités du parcours.';
$string['badgedescription_firststep'] = 'Décerné pour avoir terminé la première étape du parcours.';
$string['badgedescription_halfway'] = 'Décerné pour avoir terminé la première moitié du parcours.';
$string['badgedescription_part'] = 'Décerné pour avoir terminé la partie « {$a} ».';
$string['badgedescription_step'] = 'Décerné pour avoir terminé l\'étape « {$a} ».';
$string['badges'] = 'Badges';
$string['badgesenabled'] = 'Badges intégrés';
$string['badgesenabled_help'] = 'Crée des badges de cours modernes qui suivent le parcours. Ce sont de vrais badges Moodle : ils sont décernés automatiquement quand les activités sont terminées, apparaissent dans le profil de l\'apprenant et peuvent être exportés. Leurs critères suivent les activités dont l\'achèvement est activé.';
$string['badgetype_finisher'] = 'Badge « Parcours terminé »';
$string['badgetype_finisher_desc'] = 'Toutes les activités du parcours sont terminées';
$string['badgetype_firststep'] = 'Badge « Premiers pas »';
$string['badgetype_firststep_desc'] = 'La première étape est terminée';
$string['badgetype_halfway'] = 'Badge « Mi-parcours »';
$string['badgetype_halfway_desc'] = 'La première moitié des étapes est terminée';
$string['banner'] = 'Bannière';
$string['banner_help'] = 'Image affichée en haut du cours. Une image large d\'environ 1920 × 320 pixels donne le meilleur résultat. Laissez vide pour utiliser la bannière de l\'établissement.';
$string['bannercolor'] = 'Couleur du bandeau';
$string['bannercolor_help'] = 'Couleur de l\'en-tête du cours, au format #RRGGBB. Laissez vide pour utiliser la couleur de l\'établissement.';
$string['bannerheight'] = 'Hauteur de la bannière';
$string['bannerheightcompact'] = 'Fine';
$string['bannerheightlarge'] = 'Grande';
$string['bannerheightnone'] = 'Pas de bannière';
$string['bannerheightnormal'] = 'Normale';
$string['bannerposition'] = 'Cadrage de la bannière';
$string['bannerpositionbottom'] = 'Bas';
$string['bannerpositioncenter'] = 'Centre';
$string['bannerpositiontop'] = 'Haut';
$string['cachedef_stats'] = 'Progression des apprenants affichée aux enseignants';
$string['currentsection'] = 'Étape en cours';
$string['error:invalidcolour'] = 'Saisissez une couleur au format #RRGGBB, par exemple #4338CA.';
$string['error:lowcontrast'] = 'Le texte blanc est difficile à lire sur cette couleur (contraste {$a->ratio}:1, il faut au moins {$a->minimum}:1). Choisissez une couleur plus foncée.';
$string['estimatedduration'] = 'Durée estimée (minutes)';
$string['estimatedduration_help'] = 'Temps nécessaire pour terminer cette étape. Il est affiché sur l\'étape et sert à estimer le temps restant du cours. Laissez 0 pour ne pas l\'afficher.';
$string['focusmode'] = 'Mode focus';
$string['focusmode_help'] = 'Permet d\'ouvrir une étape sur sa propre page et d\'en suivre les activités une par une.';
$string['hidefromothers'] = 'Cacher';
$string['layout'] = 'Affichage par défaut';
$string['layout_help'] = 'Façon dont les étapes sont dessinées par défaut. Les apprenants peuvent passer d\'un affichage à l\'autre.';
$string['layoutgrid'] = 'Grille';
$string['layoutpath'] = 'Carte';
$string['legacysectionname'] = 'Étape';
$string['loadingpathway'] = 'Chargement du parcours…';
$string['managecoursebadges'] = 'Gérer les badges du cours (image, description, critères)';
$string['newsection'] = 'Nouvelle étape';
$string['page-course-view-waypoint'] = 'Toute page principale de cours au format Parcours';
$string['page-course-view-waypoint-x'] = 'Toute page de cours au format Parcours';
$string['partbadges'] = 'Badges de partie';
$string['partbadges_help'] = 'Crée un badge de cours pour chaque sous-section, décerné quand toutes les activités de la sous-section sont terminées.';
$string['plugin_description'] = 'Le cours est un parcours visuel fait d\'étapes, avec la progression, un mode focus et des badges.';
$string['pluginname'] = 'Parcours';
$string['privacy:metadata'] = 'Le format Parcours n\'enregistre aucune donnée personnelle.';
$string['section0name'] = 'Introduction';
$string['sectionname'] = 'Étape';
$string['settings:accentcolor_desc'] = 'Couleur principale par défaut des cours.';
$string['settings:allowcustomisation'] = 'Les enseignants peuvent personnaliser les couleurs';
$string['settings:allowcustomisation_desc'] = 'Si cette option est désactivée, tous les cours utilisent les couleurs de l\'établissement.';
$string['settings:appearance'] = 'Apparence de l\'établissement';
$string['settings:appearance_desc'] = 'Ces valeurs s\'appliquent à tous les cours au format Parcours. Les enseignants peuvent en modifier certaines dans les paramètres du cours si c\'est autorisé.';
$string['settings:badges_desc'] = 'Les badges intégrés sont de vrais badges de cours. Les badges de cours doivent être activés sur le site.';
$string['settings:bannercolor_desc'] = 'Couleur par défaut des en-têtes de cours.';
$string['settings:defaultbadges'] = 'Badges intégrés activés par défaut';
$string['settings:defaultbadges_desc'] = 'Valeur de l\'option « Badges intégrés » pour les nouveaux cours.';
$string['settings:defaultbanner'] = 'Bannière par défaut';
$string['settings:defaultbanner_desc'] = 'Bannière utilisée par les cours qui n\'ont pas la leur.';
$string['settings:enforcebanner'] = 'Imposer la bannière par défaut à tous les cours';
$string['settings:enforcebanner_desc'] = 'Si cette option est activée, les enseignants ne peuvent pas choisir leur propre bannière.';
$string['settings:enforcecontrast'] = 'Refuser les couleurs peu contrastées';
$string['settings:enforcecontrast_desc'] = 'Refuse les couleurs sur lesquelles le texte blanc n\'atteint pas le rapport de contraste de 4,5:1 exigé par le niveau AA des WCAG 2.2.';
$string['showfromothers'] = 'Afficher';
$string['showresume'] = 'Afficher le raccourci « Reprendre »';
$string['stepbadge'] = 'Badge pour cette étape';
$string['stepbadge_help'] = 'Crée un badge de cours décerné quand toutes les activités de cette étape sont terminées. Les badges d\'étape doivent être activés dans les paramètres du cours.';
$string['stepbadges'] = 'Badges d\'étape';
$string['stepbadges_help'] = 'Autorise un badge par étape. Choisissez les étapes concernées dans les paramètres de chaque étape.';
$string['stepdefaultname'] = 'Étape {$a}';
$string['subsectiondisplay'] = 'Sous-sections';
$string['subsectiondisplay_help'] = 'Façon d\'afficher les sous-sections d\'une étape. Groupes : chaque sous-section est un groupe d\'activités titré et repliable, avec sa propre progression. Mini-parcours : les sous-sections sont les jalons d\'un petit parcours à l\'intérieur de l\'étape. Fusionnées : les activités des sous-sections sont listées avec les autres activités de l\'étape.';
$string['subsectiondisplaygroups'] = 'Groupes d\'activités';
$string['subsectiondisplaymerged'] = 'Fusionnées dans l\'étape';
$string['subsectiondisplaysteps'] = 'Mini-parcours dans l\'étape';
$string['task:syncbadges'] = 'Synchroniser les badges d\'un cours au format Parcours';
$string['ui:activitiescount'] = '{$a} activités';
$string['ui:activitycount'] = '1 activité';
$string['ui:availabilitynote'] = 'Pas encore disponible.';
$string['ui:average'] = 'Moyenne des apprenants';
$string['ui:averagelabel'] = 'Progression moyenne des apprenants : {$a} %';
$string['ui:badgeawarded'] = 'Décerné à {$a} apprenants';
$string['ui:badgeawardedone'] = 'Décerné à 1 apprenant';
$string['ui:badgeearned'] = 'Obtenu';
$string['ui:badgeearnedon'] = 'Obtenu le {$a}';
$string['ui:badgelocked'] = 'Pas encore obtenu';
$string['ui:badges'] = 'Badges du cours';
$string['ui:badgesall'] = 'Voir tous les badges du cours';
$string['ui:completed'] = 'Terminé';
$string['ui:completionerror'] = 'Votre progression n\'a pas pu être enregistrée. Réessayez.';
$string['ui:completionrate'] = 'Terminée par {$a} % des apprenants';
$string['ui:continue'] = 'Continuer';
$string['ui:currentstep'] = 'Étape en cours';
$string['ui:dropoff'] = 'Point de décrochage';
$string['ui:dropoffdesc'] = 'Beaucoup d\'apprenants s\'arrêtent à l\'étape « {$a} ».';
$string['ui:failed'] = 'Non réussi';
$string['ui:focusback'] = 'Retour au parcours';
$string['ui:focusmodeopen'] = 'Ouvrir en mode focus';
$string['ui:focusnext'] = 'Suivant';
$string['ui:focusprevious'] = 'Précédent';
$string['ui:layoutgrid'] = 'Grille';
$string['ui:layoutpath'] = 'Carte';
$string['ui:markdone'] = 'Marquer comme terminé';
$string['ui:marktodo'] = 'Marquer comme non terminé';
$string['ui:nextstep'] = 'Terminez une étape pour débloquer la suivante.';
$string['ui:noactivities'] = 'Pas encore d\'activité.';
$string['ui:openactivity'] = 'Ouvrir l\'activité';
$string['ui:openstep'] = 'Étape suivante : {$a}';
$string['ui:partcompletionrate'] = '{$a} % des apprenants';
$string['ui:partcount'] = '1 partie';
$string['ui:partscount'] = '{$a} parties';
$string['ui:partslabel'] = 'Parties de l\'étape';
$string['ui:pathway'] = 'Votre parcours';
$string['ui:progress'] = 'Progression';
$string['ui:progresslabel'] = 'Progression : {$a->percentage} %, {$a->completed} activités terminées sur {$a->total}';
$string['ui:remaining'] = 'Il reste environ {$a}';
$string['ui:resume'] = 'Reprendre où vous en étiez';
$string['ui:resumepart'] = '{$a->step} › {$a->part}';
$string['ui:resumetitle'] = 'Étape {$a->number} · {$a->name}';
$string['ui:statusavailable'] = 'Disponible';
$string['ui:statuscurrent'] = 'En cours';
$string['ui:statusdone'] = 'Terminée';
$string['ui:statuslocked'] = 'Verrouillée';
$string['ui:stepcompletion'] = 'Achèvement de {$a->name} : {$a->percentage} %';
$string['ui:stepof'] = 'Étape {$a}';
$string['ui:steps'] = '{$a} étapes';
$string['ui:stepsone'] = '1 étape';
$string['ui:studentsenrolled'] = '{$a} apprenants inscrits';
$string['ui:studentsenrolledone'] = '1 apprenant inscrit';
$string['ui:teacherinsights'] = 'Progression des apprenants';
$string['ui:todo'] = 'À faire';
$string['ui:viewlayout'] = 'Affichage du parcours';
