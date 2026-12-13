# TempoBountyHunter — Production et validation

**Version de conception 1.0 — 13 décembre 2026.** Les tableaux ci-dessous décrivent le travail à réaliser et les observations à recueillir. Aucun résultat de jeu ou de performance n'est revendiqué.

## 1. Point de départ réel

Au début de cette reprise, le dépôt `darknigthmare/TempoBountyHunter` contenait un README de titre sur `main`, au commit `7f5090f1c70105b114d70199d6016ca13135b97b`. Le GDD NoName de 2012 apporte le concept ; il ne constitue pas un prototype. La livraison documentaire ajoute la bible, les règles, les catalogues et la provenance.

La priorité de production est de démontrer que **temps, orientation et combat fonctionnent ensemble**. Produire immédiatement une grande collection d'armes ou six cartes ferait dépendre beaucoup de contenu de règles encore non éprouvées.

## 2. Lots de réalisation

| Lot | Contenu concret | Condition de sortie |
| --- | --- | --- |
| T0 — Conception | Bible, sources, règles, catalogue et cas d'échec | Contradictions repérées et règles principales partagées |
| T1 — Laboratoire | Un avatar, une arme, un objectif, une paroi et deux versions d'une pièce | Position, dégâts et objectif survivent à toutes les transitions prévues |
| T2 — City 4v4 | Petite carte présente/future, règles réseau, deux factions, début et fin de manche | Huit participants peuvent terminer deux manches sans blocage ou divergence d'objectif |
| T3 — City complète | Troisième époque, quatre rôles par faction, premier véhicule léger et progression horizontale | Lisibilité de chaque époque et contre-jeu établis sur une carte complète |
| T4 — Combat 12v12 | Taille de carte ajustée, réseau et déploiement adaptés, équipages et limitations de flotte | Parties complètes, performances et équité vérifiées avec la charge cible |
| T5 — Mothership | Sabotage, intérieur orienté, seconde famille de carte | Le mode apporte une expérience différente et conserve les règles communes |
| T6 — Catalogue et contrats | Véhicules lourds, options restantes, IA et contrats coopératifs | Chaque ajout passe les critères propres à son coût, sa lisibilité et son contre-jeu |

Ces lots sont des dépendances de production. Ils ne donnent pas un calendrier ni une estimation de budget. T3 et T4 peuvent être subdivisés ; le passage dépend de preuves, pas du nombre de fichiers créés.

### Ce qui doit exister dans T2

Un écran de lancement, un réglage des commandes, une entrée dans la partie, une arme fonctionnelle par faction, des dégâts, une mort, une réapparition, un objectif interactif, une transition temporelle, une traversée gravitationnelle, une fin de manche et un débriefing. Les effets et formes temporaires sont identifiés comme tels. La preuve porte sur la boucle complète, pas sur un couloir vide ou une démonstration de caméra.

## 3. Architecture proposée

**Choix de conception : Unreal Engine avec logique de jeu partagée entre entraînement local et sessions réseau.** La version, les modules et les cibles matérielles sont à fixer au début du laboratoire. Aucun projet Unreal compilé n'est présent dans cette livraison documentaire.

La documentation Epic décrit une architecture réseau client-serveur et un état de jeu autoritaire détenu par le serveur. Elle recommande de prendre en compte le multijoueur dès la conception. Ces éléments motivent ici la séparation entre simulation, présentation et entrées ; ils ne prouvent pas que la réplication de TempoBountyHunter existe déjà. [Source officielle : Networking Overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine).

| Domaine proposé | État dont il est responsable | Ne doit pas décider seul de… |
| --- | --- | --- |
| Match | Manche, camp, progression, victoire, chronomètre actif | La géométrie locale d'une animation |
| Temps | Époque, numéro de cycle, annonce et instant commun de transition | Recharger une arme ou attribuer une récompense |
| Monde | Correspondances entre états, routes, volumes, appuis et sorties | Changer le score du match |
| Combat | Dégâts, munitions, délais, projectiles, soins et statut | Choisir une époque différente pour un client |
| Gravité | Appui, orientation autorisée, vitesse et franchissement | Appliquer une rotation purement visuelle à la collision |
| Véhicule | Châssis, modules, équipage, sièges et ravitaillement | Séparer gratuitement un occupant de son véhicule |
| Contrat | Objectif secondaire, participants et résultat | Annuler l'objectif collectif ou créer des crédits en double |
| Présentation | Caméra, HUD, son, effets et accessibilité | Modifier une portée, un délai ou un point de capture |

Le contrat de données doit être identique en entraînement et en match. Les bots envoient des intentions de jeu ; ils ne contournent pas les règles d'interaction parce qu'ils connaissent la carte ou le prochain état.

## 4. Données de niveau et de contenu

Chaque niveau possède un identifiant stable, une liste d'époques, des repères communs, des volumes jouables, des points de déploiement et des tables de correspondance. Les surfaces de gravité portent une catégorie, des orientations d'entrée et de sortie et les gabarits autorisés. La future version des données devra être référencée dans les replays et les rapports d'erreur.

Un point de correspondance n'est pas seulement une position. Il comprend l'appui attendu, la place libre autour du corps, une direction de regard cohérente, l'absence de conflit avec l'objectif et la compatibilité avec un véhicule entier. Une zone conçue pour un fantassin ne devient pas automatiquement valable pour un char.

Les armes, rôles et véhicules utilisent des identifiants stables et des paramètres séparés des textes affichés. Les valeurs d'équilibrage restent réunies dans un jeu de données versionné. Ajouter une traduction ne change pas un identifiant de sauvegarde. Renommer un véhicule ne casse pas l'historique de maîtrise.

Pour chaque asset, conserver origine, auteur ou fournisseur, usage prévu, résolution ou gabarit, variantes et version. Les références du GDD ne sont pas assimilées à des fichiers d'assets prêts à intégrer. La création artistique commence par une représentation originale testée dans son rôle.

## 5. Cycle temporel et réseau

Le serveur annonce le prochain changement avec un numéro de cycle et un instant partagé. Les clients préparent la géométrie et les effets avant cet instant. La fin de l'avertissement déclenche la résolution commune décrite dans [Temps, gravité et combat](TEMPS_GRAVITE_COMBAT.md).

Les **2 secondes de transition** sont une durée de simulation et de présentation définie par les règles. Elles ne deviennent pas arbitrairement plus longues parce qu'un ordinateur lent n'a pas terminé son chargement. Les états requis sont préchargés ; un client incapable de rejoindre l'état actif entre en resynchronisation ou en observation selon les règles de connexion. Il ne reste pas invulnérable en jeu pendant qu'il charge.

Le message de résolution associe époque, états d'acteurs et identifiant de transition. Le rejouer après une reconnexion ne doit pas compter comme une seconde récompense, une nouvelle téléportation ou un double tir. Les clients ne peuvent pas décider eux-mêmes qu'un objectif appartient encore à l'époque précédente.

### Reconnexion

La réservation éventuelle de la place est limitée et annoncée. Au retour, le client reçoit l'époque, les acteurs pertinents, les objectifs, les ressources et le temps actif courant. Une reconnexion n'accorde ni équipement neuf ni nouvelle prime. Un véhicule conserve un état de siège valide si son occupant a quitté la session ; son comportement est explicite et ne dépend pas de l'animation encore affichée sur un autre écran.

### Déconnexion et abandon

Si une partie s'arrête faute de connexion, le résultat distingue interruption et victoire. Un compte rendu local ne peut pas se présenter comme un score classé vérifié. Le jeu doit rester utilisable en entraînement lorsque les services réseau ne sont pas disponibles.

## 6. Sauvegarde

Séparer profil, préférences, maîtrise, apparences, contrats narratifs et état d'une partie en cours. Les paramètres de confort et de commandes sont chargés avant le tutoriel. Une mise à jour conserve une copie récupérable du profil avant migration et détecte une version inconnue sans réécrire silencieusement les données.

Les récompenses utilisent un identifiant de résultat unique. Relancer un débriefing, perdre la connexion ou ouvrir deux écrans de résultat ne peut pas les accorder plusieurs fois. Une mission annulée conserve les réglages mais ne fabrique pas une complétion.

Les fichiers de replay futurs doivent préciser version du jeu, données de carte, règles et cycle. Un replay incompatible est signalé, pas exécuté comme s'il reproduisait fidèlement le comportement courant. Les captures et exports du joueur ne sont pas confondus avec ces états de simulation.

## 7. Budgets à mesurer

Le premier profil PC vise une présentation fluide à 60 images par seconde sur une machine de référence à définir. Aucun résultat matériel n'est annoncé avant mesure. Le pas de simulation serveur, la fréquence d'envoi et les budgets réseau sont choisis après le laboratoire, avec la cible 24 combattants et les véhicules effectivement autorisés.

Mesurer séparément la durée du calcul de jeu, le rendu, la mémoire des époques chargées, l'activité réseau et les pics lors d'une transition. Une moyenne satisfaisante ne suffit pas si chaque changement provoque un arrêt perceptible. Le niveau teste aussi le pire cas autorisé de projectiles, effets et équipages.

Les variantes de niveau peuvent partager géométrie stable, matériaux et données communes. Ce partage ne doit pas effacer les différences tactiques. Optimiser après avoir identifié le coût, en gardant visibles les silhouettes, points faibles et avertissements qui permettent de jouer.

## 8. Cas de validation indispensables

| Cas | Observation attendue |
| --- | --- |
| Deux joueurs occupent des appuis différents qui convergent | Résolution déterministe, aucun chevauchement ni meurtre gratuit |
| Un joueur se tient sous un volume qui apparaît | Correspondance valide, annonce cohérente et absence de blocage |
| Un équipage complet traverse une transition | Même châssis, occupants et état des modules après résolution |
| Un tir ou explosif est actif au changement | Règle de conservation ou d'arrêt appliquée sans double dégât |
| Une interaction se termine à la limite du cycle | Résultat unique, identique sur tous les clients |
| Un joueur est blessé puis traverse une époque | Santé, munitions et délais persistent conformément aux règles |
| Le client arrive en retard ou perd des paquets | L'état autoritaire reste cohérent ; l'interface indique la reprise |
| Une reconnexion intervient au débriefing | Une seule récompense et résultat exact |
| Une route de gravité domine le point final | Contre-route ou exposition démontrée par une partie de test |
| Une équipe perd son véhicule lourd | Au moins une possibilité raisonnable de défense ou de retour |
| Les deux manches ont exactement le même résultat | Égalité ou départage documenté, sans règle cachée liée aux éliminations |
| Le joueur désactive les mouvements de caméra | Même gameplay, informations essentielles conservées |

Tester d'abord les transitions sans combat, puis avec deux joueurs, puis avec huit. Les conditions réseau de laboratoire comprennent une connexion locale stable, des délais simulés de plusieurs niveaux et une perte limitée de paquets ; les valeurs exactes et résultats sont inscrits dans le rapport de session. Les essais servent à résoudre un risque identifié, pas à accumuler des lignes de « tests » reproduisant seulement le texte de la spécification.

## 9. Évaluer le jeu avec des joueurs

Après une partie, demander au joueur de désigner l'époque, d'expliquer un changement de route et d'indiquer comment il aurait contré une position qui l'a éliminé. Observer s'il regarde l'avertissement ou apprend à l'ignorer. Mesurer les temps sans action, les distances de retour au combat, l'utilisation des routes et les abandons après un changement.

Comparer les factions à niveau comparable et inverser les côtés. Une statistique de victoire sur quelques parties ne prouve pas l'équilibre. Documenter composition d'équipe, expérience des participants et carte utilisée. Une arme utile mais incompréhensible peut nécessiter un travail de feedback avant un changement de dégâts.

Les rôles de soutien doivent pouvoir décrire leur contribution après la partie. Les conducteurs doivent avoir de vraies décisions même lorsque la tourelle fait les éliminations. Le joueur débutant doit pouvoir participer à l'objectif sans connaître toutes les variantes de niveau.

## 10. Risques et décisions conditionnelles

| Risque | Première réponse | Condition de révision |
| --- | --- | --- |
| Les changements interrompent trop souvent le combat | Tester le cycle 90/12/2 avec une petite carte | Les joueurs attendent davantage qu'ils ne planifient |
| Trois époques rendent le terrain illisible | Stabiliser les repères et introduire le passé après deux états maîtrisés | Les joueurs ne savent pas expliquer une route perdue |
| Les parois fatiguent visuellement | Options de caméra et parcours courts lisibles | Inconfort observé même avec réglages réduits |
| La flotte domine l'infanterie | Corridors, coûts, faiblesse de modules et limitation simultanée | Absence de réponse viable pour une équipe coordonnée à pied |
| Le catalogue dépasse la capacité de production | Produire une unité représentative par famille | Les variantes multiplient les coûts sans décision tactique nouvelle |
| Le réseau et les changements divergent | Réduire le laboratoire à un petit nombre d'états autoritaires | Divergence reproductible sans effets visuels complexes |

Une révision de périmètre conserve l'intention et explicite le compromis. Si un tripod géant ne fonctionne pas sur City, sa présence peut être réservée à une carte adaptée ; elle ne doit pas dégrader toutes les routes pour sauver un nombre de véhicules.

## 11. Backlog prioritaire

| Priorité | Travail | Livrable observable |
| --- | --- | --- |
| P0 | Fixer les gabarits et correspondances de la pièce de laboratoire | Passage complet sol/mur/époque sans blocage |
| P0 | Définir état autoritaire et messages de cycle | Deux clients observent les mêmes événements dans le même ordre |
| P0 | Construire un objectif et une fin de manche | Résultat reproductible et reprise d'une nouvelle manche |
| P1 | Construire la petite City et son enseignement | Partie 4v4 complète compréhensible |
| P1 | Produire les silhouettes initiales et annonces | Faction, état et danger identifiables sans lire un long texte |
| P1 | Ajouter paramètres, sauvegarde et reprise | Le joueur retrouve ses réglages et résultats exacts |
| P2 | Qualifier un véhicule léger et ses occupants | Entrée, conduite, dégâts, transition et sortie fonctionnelles |
| P2 | Étendre rôles, passé et seconde carte | Chaque ajout change les décisions sans casser le cœur |
| P3 | Étendre flotte lourde et contrats coopératifs | Expériences complètes validées sur les mêmes règles |

Chaque lot futur doit conserver les preuves utiles : version, scénario, résultat attendu, observation et limite restante. Une case n'est terminée que lorsque le comportement est présent et observé.
