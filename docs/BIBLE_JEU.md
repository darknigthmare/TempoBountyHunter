# TempoBountyHunter — Bible du jeu

**Version : 1.0 — 13 décembre 2026**  
**Nom historique : NoName. Dépôt confirmé par le créateur : `darknigthmare/TempoBountyHunter`.**  
**Nature : conception complète à produire ; aucune implémentation jouable n'est attestée par ce document.**

## 1. La promesse

Une équipe progresse dans une ville en guerre. Elle connaît le boulevard, le bâtiment qui le domine et le passage sous la gare. Une alarme annonce le prochain changement d'époque. Quelques secondes plus tard, le boulevard est coupé par des constructions extraterrestres, l'ancien bâtiment devient une ruine et un chemin apparaît sur sa façade. Le joueur qui a compris le lieu avant la transformation peut prendre l'avantage ; celui qui découvre la carte peut encore lire l'annonce, rejoindre un passage stable et se défendre.

**TempoBountyHunter est un FPS multijoueur de combat et d'objectifs dans un champ de bataille temporel.** Son intérêt vient de l'anticipation d'un espace qui change, de l'exploitation de la gravité et de la coopération entre fantassins et véhicules. Les réflexes comptent, mais la lecture du terrain et la coordination doivent compter autant.

Le terme « chasseur » donne une place au joueur dans cet univers : il suit une cible, récupère une signature temporelle, protège une extraction ou neutralise un appareil. Les primes servent l'opération collective. Elles ne poussent pas les joueurs à abandonner l'objectif pour accumuler des éliminations individuelles.

### Les cinq piliers

1. **Reconnaître un lieu à travers ses époques.** Chaque version conserve des repères communs et modifie des routes ou des couvertures significatives.
2. **Combattre sur un espace orienté.** Certains murs et plafonds sont de vrais terrains, avec entrées, sorties et limites lisibles.
3. **Affronter une faction différente mais compréhensible.** Les humains stabilisent, soutiennent et concentrent leur puissance ; les aliens redistribuent, annoncent et transforment leurs angles d'attaque.
4. **Rendre l'équipe plus efficace.** Repérage, soins, réparation, transport et capture ont une valeur visible au débriefing.
5. **Faire de chaque puissance une responsabilité.** Un char, un tripod ou une position au plafond apporte un avantage précis et des vulnérabilités exploitables.

## 2. Origine et statut des choix

Le [GDD de 2012](sources/NoName_GDD_2012.txt) fixe les éléments fondateurs : multijoueur, humains du futur contre aliens du temps, passé/présent/futur, murs et plafonds, ville à dispositif temporel, infiltration d'un vaisseau-mère et neuf concepts de véhicules. L'association avec ce dépôt vient de la précision du créateur du 13 décembre 2026.

La présente version développe les zones laissées ouvertes : noms des factions, récit, classes, durée des cycles, règles de collision, formats de match, économie, contrôles et plan de production. Ce sont des **choix de conception nouveaux**, autorisés par la demande de développer le concept à fond. Ils ne sont pas attribués rétroactivement au document de 2012. Le [registre des décisions](SOURCES_ET_DECISIONS.md) permet de retrouver cette distinction.

Les inspirations historiques Prey et La Guerre des mondes décrivent une intention de déplacement ou de silhouette. Le jeu reçoit ses propres personnages, armes, interfaces, noms et formes finales.

## 3. Fiche du projet

| Sujet | Direction retenue |
| --- | --- |
| Genre | FPS d'objectifs, affrontements de factions, véhicules et changements temporels |
| Caméra | Première personne à pied ; poste de conduite adapté par véhicule |
| Support initial proposé | PC, clavier/souris et manette |
| Première preuve jouable | City, 4 contre 4, présent/futur, un parcours de gravité |
| Cible complète | 12 contre 12, trois époques, City et Mothership prioritaires |
| Public recherché | Joueurs aimant les FPS de coopération tactique et les espaces inhabituels |
| Durée visée | Manches courtes et lisibles ; City 12 minutes actives réglementaires par manche, Mothership 10, avec prolongations conditionnelles documentées |
| Structure | Deux manches avec inversion des factions pour les assauts comparatifs |
| Accès solo | Entraînement et bots à développer ; contrats narratifs en extension |
| Coopération distincte | Contrats pour 2 à 4 joueurs, après validation du cœur multijoueur |
| Progression | Maîtrise, collection et personnalisation ; puissance de base accessible à tous |
| Technologie | Architecture Unreal proposée, version exacte à choisir au premier prototype |

Les nombres de joueurs, durées et paramètres ne sont pas des résultats mesurés. Ils constituent le contrat initial de prototypage et peuvent être ajustés avec des observations de parties.

## 4. Univers : une guerre pour décider du futur

### 4.1 La Convergence

À Vesper, une métropole humaine du futur, un dispositif extraterrestre atteint le centre urbain. Il ne fait pas simplement vieillir les objets. Il impose au même endroit plusieurs états possibles de la ville : avant l'invasion, pendant l'impact et après une longue occupation. Les habitants nomment ce phénomène la **Convergence**.

Une place peut être intacte dans le passé, barricadée au présent et traversée par une structure alien dans le futur. Le même monument, un même fleuve et les grandes masses du quartier permettent de s'orienter. Les variantes temporelles sont conçues ; elles ne sont pas générées au hasard pendant une partie.

La Convergence révèle un futur possible, pas une fin déjà écrite. Gagner une opération n'oblige donc pas la fiction à supprimer toutes les opérations suivantes. Les affrontements multijoueurs représentent des issues tactiques différentes de cette guerre.

### 4.2 Le Corps de Rémanence

Le Corps réunit soldats, ingénieurs de terrain, pilotes et spécialistes de la récupération. Il veut empêcher l'installation durable du dispositif, extraire les civils et sauver les informations capables de rétablir les communications. Ses équipements montrent des réparations, des protections rigides et des instruments compréhensibles : câbles, aimants, cartouches, radiateurs et témoins de charge.

Tous ses membres ne poursuivent pas le même intérêt. Certains veulent détruire toute technologie temporelle ; d'autres souhaitent la comprendre. Le joueur rencontre cette divergence dans les contrats et les dialogues de préparation, sans devoir choisir un alignement qui l'empêcherait de jouer avec ses amis.

### 4.3 Le Concordat des Aïons

Les Aïons ont développé une civilisation autour de la continuité de leur espèce. Ils considèrent certaines lignes temporelles comme instables et cherchent à les contraindre. À leurs yeux, occuper Vesper permet d'éviter une catastrophe future ; aux yeux des humains, il s'agit d'une conquête qui retire toute liberté à la ville.

Leur technologie donne une impression de matière sous tension : segments articulés, membranes énergétiques, surfaces qui se referment et pièces organisées autour d'un noyau. Leur présence doit être reconnaissable sans reproduire une créature d'une autre licence. Les corps restent lisibles à distance ; les articulations et points faibles expliquent les mouvements.

Un combattant alien est un personnage jouable à part entière. Son briefing expose ce qu'il protège, sa défaite a un sens et ses unités de soutien sont valorisées autant que les unités humaines.

### 4.4 Le joueur et la prime temporelle

Un chasseur de primes temporelles ne voyage pas librement vers un lieu privé pour disparaître du combat. Il est habilité à reconnaître des signatures, transporter des échantillons et s'engager dans une opération. Les deux factions disposent de leurs propres chasseurs.

La prime peut viser un relais de transmission, le dispositif de navigation d'un convoi, une archive enfermée dans un bâtiment accessible à une seule époque ou un agent non joueur dans une mission coopérative. La récompense dépend de l'objectif et de la participation utile. Le joueur n'achète pas le droit de posséder une arme plus forte que celles des autres.

## 5. Boucles de jeu

### 5.1 À l'échelle de quelques secondes

Observer l'époque et l'objectif, identifier une couverture ou une surface autorisée, avancer avec son groupe, tirer ou utiliser son outil, puis se replacer. L'état de l'arme, le sens de la gravité et le prochain changement doivent rester visibles pendant cette décision.

Le mouvement conserve du poids. Le sprint expose ; une transition sur une paroi suit une entrée identifiable ; un véhicule s'engage dans une route dont la largeur et le plafond lui conviennent. L'habileté vient de la maîtrise de ces engagements, pas de changements d'orientation incompréhensibles.

### 5.2 À l'échelle d'un cycle

L'équipe prépare le changement d'époque. Un éclaireur marque un passage ; un soutien maintient le groupe en vie ; un ingénieur protège un point de franchissement ; l'assaut force une position. Une fois la transformation résolue, le groupe exploite une route devenue disponible ou change de plan.

Chaque époque dure initialement **90 secondes**, dont **12 secondes d'avertissement**. La transition commune ajoute **2 secondes** pendant lesquelles combat, objectifs et chronomètres actifs sont suspendus. Le [contrat des transitions](conception/TEMPS_GRAVITE_COMBAT.md) précise tous les états concernés. Ce gel bref est un choix de lisibilité et d'équité à éprouver, pas un effet vidéo destiné à masquer une simulation incohérente.

### 5.3 À l'échelle d'une manche

Déploiement, lecture du plan, progression vers les objectifs, adaptation aux époques, résolution et débriefing. Les résultats expliquent pourquoi la manche a été gagnée : étapes atteintes, progression, temps actif et contributions. Les éliminations apparaissent, mais ne remplacent pas le résultat de mission.

### 5.4 Entre les parties

Le joueur consulte sa maîtrise, personnalise sa tenue et son équipement, lit les archives acquises et choisit un contrat compatible avec la prochaine opération. Le menu présente ce qui est disponible maintenant. Les extensions futures n'y apparaissent pas comme des boutons fonctionnels avant leur réalisation.

## 6. Les trois époques

| Époque | Sens dans l'univers | Lecture visuelle | Conséquence tactique |
| --- | --- | --- | --- |
| Passé | Vesper avant l'impact | Structures civiles, lumière plus claire, voies peu obstruées | Accès intérieurs, routes basses, protections urbaines intactes |
| Présent | Vesper pendant l'invasion | Dégâts récents, barrages, machines de secours | Fronts reconnaissables, couvertures intermédiaires, objectifs humains actifs |
| Futur | Vesper sous une occupation possible | Croissance alien, ruines réorganisées, structures gravitationnelles | Nouveaux surplombs, passages de façade, obstacles lourds déplacés |

Une époque ne doit pas devenir automatiquement « celle des humains » ou « celle des aliens ». Les chemins sont différents mais accessibles aux deux camps selon les mêmes règles. Les capacités et silhouettes donnent l'asymétrie ; le droit d'exister sur une partie de la carte ne dépend pas du choix de faction.

Les dégâts, munitions, délais de réutilisation et ressources d'équipe ne se réinitialisent pas avec l'époque. Un pont qui change d'état peut modifier la route ; il ne rend pas ses occupants neufs. Les correspondances de lieux sont préparées par les concepteurs et vérifiées avec joueurs, véhicules et objectifs.

## 7. Gravité, orientation et combat

Les parcours gravitationnels sont des chemins matérialisés par des surfaces ou volumes compatibles. Le joueur doit pouvoir voir où il entre, dans quel sens il marchera et où il pourra sortir. Une prévisualisation courte indique la surface d'arrivée avant engagement. Les aliens ne disposent pas d'un accès invisible qui contournerait les règles humaines.

L'objectif est de transformer la topologie du combat. Un groupe peut surveiller un passage depuis une façade ; un ennemi peut le contourner par un plafond ; une arme lourde peut fermer une sortie. Les lignes de vue sont donc testées dans les trois dimensions. Une route spectaculaire qui domine toutes les autres sans exposition est retravaillée.

La caméra propose une transition orientée complète et une présentation réduisant les mouvements visuels. Les éléments compétitifs restent identiques : position, collision, vitesse et visibilité. Une préférence de confort ne doit pas fournir une nouvelle capacité de déplacement. La VR n'appartenait pas au GDD de 2012 et n'est pas une condition du premier jeu TempoBountyHunter.

Le combat associe armes balistiques, impulsions énergétiques et outils. Toute capacité importante annonce son début, possède un effet lisible et offre une réponse possible : se couvrir, interrompre, contourner, réparer ou attendre un engagement. Les limites et paramètres détaillés se trouvent dans le [document de systèmes](conception/TEMPS_GRAVITE_COMBAT.md).

## 8. Factions, rôles et équipements

| Fonction collective | Corps de Rémanence | Concordat des Aïons | Responsabilité commune |
| --- | --- | --- | --- |
| Ouvrir le combat | Assaut | Percuteur | Déloger une position et soutenir l'entrée du groupe |
| Comprendre le terrain | Reconnaissance | Éclaireur | Lire les routes, détecter les menaces et transmettre l'information |
| Maintenir le groupe | Soutien | Tisseur | Soigner ou protéger, aider la reprise d'un combat |
| Agir sur les machines | Ingénieur | Architecte | Réparer, neutraliser et entretenir les dispositifs |

Les rôles offrent des façons différentes de contribuer ; aucune équipe n'est forcée d'attendre un joueur particulier pour progresser. Une solution moins efficace mais possible existe en l'absence du rôle idéal. Les outils de classe complètent l'arme et ne transforment pas le jeu en succession de capacités permanentes.

Le [catalogue](conception/FACTIONS_ARSENAL_VEHICULES.md) décrit **20 armes portatives, huit outils de rôle et 12 véhicules**, dont les neuf véhicules du concept historique. Les ajouts sont identifiés. Les nombres définissent un périmètre de conception ; leur présence en jeu dépend des étapes de production.

Les équipements se débloquent par découverte ou maîtrise sous forme d'options latérales. Les équipements nécessaires pour contrer une menace sont accessibles dès le départ. Une arme alternative peut modifier la portée, le rythme et le risque ; elle ne doit pas simplement dominer la précédente.

## 9. Véhicules : rendre la coopération physique

Le véhicule à chenilles de quatre places garde ses postes distincts : conduire, défendre deux angles et servir la tourelle. Le véhicule araignée possède huit pattes et deux occupants. Le char conserve ses deux canons, ses quatre chenilles pivotantes et ses trois places. Le tripod alien doit être un événement tactique reconnaissable, avec des déplacements et points faibles compréhensibles.

La moto mono-roue exprime sa mécanique à l'écran : appuis sortis à basse vitesse, transformation puis roue principale en déplacement rapide. Cette transformation change réellement le comportement, la vulnérabilité et le choix d'une route. Elle ne sert pas uniquement à produire une animation.

Tous les véhicules ne grimpent pas sur tous les murs. Les surfaces sont catégorisées et la compatibilité est affichée avant engagement. Les véhicules lourds gardent des corridors compatibles à travers les époques. Une sortie doit pouvoir accueillir le gabarit et les occupants ; la résolution ne les disperse pas arbitrairement à l'autre bout du niveau.

Les pertes coûtent du temps et des ressources collectives, sans donner à une équipe dominante une accumulation irréversible de puissance. Les limites actives, les postes de ravitaillement et les délais de remplacement sont définis par mode. Un joueur isolé peut piloter un véhicule autorisé, mais ne remplit pas magiquement tous ses postes.

## 10. Cartes et modes

### City : Vesper

Le dispositif occupe le centre de la ville. Les humains tentent d'ouvrir l'accès, de maîtriser les relais et d'arrêter le cœur. Les Aïons protègent cette progression de leur implantation. Les époques changent les itinéraires : un commerce devient une voie de traverse, un viaduc rompu ouvre une vue et une structure alien rend une façade praticable.

City sert à enseigner les règles principales avant de les combiner : couverture ordinaire, premier changement, parcours de gravité, coopération et objectif final. La version 4 contre 4 utilise une portion resserrée ; elle n'impose pas les distances et véhicules du niveau complet.

### Mothership : Matrice d'Éclipse

Les humains ont infiltré le vaisseau-mère. Ils doivent accéder aux systèmes vulnérables et provoquer sa destruction. Les défenseurs connaissent leurs circuits mais restent soumis aux mêmes annonces et possibilités de contournement.

Le passé y révèle un vaisseau en préparation, le présent sa phase d'invasion, le futur une structure abîmée ou réorganisée par ses opérations. Les salles techniques, anneaux et baies gardent leur identité. Le combat sur les parois devient central ; la disposition reste compréhensible grâce à des axes stables et des points de repère.

### Modes complémentaires

L'escarmouche sert aux premières validations et à l'entraînement. L'extraction de contrat donne un format plus centré sur une cible ou une ressource. Les contrats coopératifs ajoutent des objectifs narratifs et des adversaires non joueurs lorsque les systèmes de base sont robustes. Les quatre cartes supplémentaires du [dossier de niveaux](conception/MODES_CARTES_MISSIONS.md) constituent une réserve d'extensions, pas une annonce de six cartes au premier lancement.

## 11. Progression et vie du joueur

### Maîtrise

La maîtrise suit les usages utiles : objectifs protégés, transports réalisés, soins pertinents, réparations, informations exploitées et succès de mission. Les récompenses répétitives sont plafonnées pour éviter de soigner des dégâts arrangés ou de réparer en boucle un véhicule volontairement exposé. Les détails d'exploitation doivent être vérifiés au moment des tests multijoueurs.

Les paliers donnent des éléments visuels, des appellations, des archives ou des options d'équipement équilibrées. Le joueur peut reprendre après une longue absence avec les mêmes contre-mesures fondamentales que les vétérans. Aucun abonnement ni économie commerciale n'est indispensable à la conception actuelle.

### Identité

Le joueur conserve un dossier pour chaque faction : apparence, rôle préféré, réglages et maîtrise. Les couleurs de personnalisation respectent les signaux d'équipe et les contours de silhouette. Les éléments cosmétiques ne masquent ni un noyau vulnérable ni la catégorie d'un combattant.

Le débriefing valorise plusieurs formes de contribution avec des chiffres expliqués. Il ne transforme pas le soutien en compétition pour « voler » une action de secours. Les contributions utiles sont créditées de manière partagée quand plusieurs joueurs participent.

### Contrats narratifs

Les contrats développent le conflit humain/alien sans imposer un long récit avant de jouer. Une opération peut demander de retrouver une balise présente uniquement dans le passé, de la transporter au présent et d'en tirer une signature lisible dans le futur. Sa chaîne doit tenir dans les mêmes règles temporelles que les matchs.

Des décisions de fin de mission peuvent modifier un dossier narratif ou une décoration de quartier dans le mode coopératif. Elles ne doivent pas fracturer les groupes multijoueurs ni rendre impossible l'accès d'un ami à une carte.

## 12. Interface et parcours complet

Le premier écran propose jouer, s'entraîner, consulter l'équipement et régler les commandes. Une fiche de mode affiche le nombre de joueurs, les objectifs, le cycle utilisé et la présence de véhicules. Le chargement reprend un schéma de la carte avec ses trois repères essentiels.

En partie, le HUD réserve une place stable à l'époque actuelle, au prochain changement, à l'objectif et à l'état de l'arme. Une icône de surface indique la gravité locale sans demander de lire une mini-carte complexe pendant une rotation. Les objectifs en hauteur affichent leur différence d'altitude ou de surface. Une alerte sonore possède aussi une indication visuelle et textuelle.

Le menu de déploiement indique pourquoi un emplacement est disponible ou bloqué. Une mort affiche une explication utile : arme, direction, état de la couverture, éventuelle sortie gravitationnelle. Elle ne révèle pas durablement toute l'équipe adverse. Le joueur peut ensuite modifier son rôle selon les règles de manche et rejoindre une vague de renforts.

Le passage en véhicule montre l'occupation des sièges, le rôle choisi, le carburant ou la charge pertinente, les munitions et l'état des modules. Quitter son siège vérifie un espace de sortie. Les cas de destruction et de déconnexion sont spécifiés avant de considérer le véhicule terminé.

## 13. Direction artistique, animation et son

### Donner trois identités à un même lieu

La palette temporelle est un indice secondaire. Le passé utilise une construction lisible et des activités civiles ; le présent montre des dommages immédiats ; le futur apporte une occupation matérielle. Un joueur daltonien doit reconnaître l'époque par les formes, les sons et les noms, sans dépendre d'une teinte unique.

Les panoramas possèdent quelques grands repères stables : tour, gare, relief ou colonne centrale. Les détails changent autour d'eux. Les annonces de transition montrent les surfaces qui vont devenir dangereuses ou indisponibles sans remplir tout l'écran de particules.

### Corps et machines

Les soldats humains portent des coques rigides aux zones prévues par le GDD et un équipement tactique adapté à leur rôle. Les aliens montrent une anatomie originale compatible avec les mêmes contraintes de collision. Les poids d'animation distinguent reconnaissance, port d'arme lourde, blessure et manipulation d'un dispositif.

Les véhicules sont conçus avec leurs pièces mobiles : chenilles, suspension, pattes, tourelles et postes d'équipage. Le point de contact et l'articulation justifient le mouvement. Une animation de réparation correspond au module réparé ; le bruit d'une chenille endommagée annonce une vulnérabilité réellement présente.

### Paysage sonore

Vesper avant l'impact comporte une ambiance urbaine contenue. L'invasion ajoute alarmes, tirs et infrastructures en panne. L'occupation future laisse entendre des machines alien et des résonances différentes. Les sons essentiels du combat gardent la priorité sur la musique et l'ambiance.

Chaque annonce temporelle utilise un motif commun puis un indice d'époque. Les armes et capacités ont une signature de départ, d'action et de fin. Les voix servent au repérage et à la fiction, avec sous-titres paramétrables. Les transformations ne doivent pas couvrir un appel d'équipe indispensable.

## 14. Accessibilité et confort

Les commandes sont réassignables. Le joueur choisit maintenir ou basculer pour viser, s'accroupir et interagir. La manette possède des réglages de sensibilité, de zones mortes et d'axes. Les menus fonctionnent sans souris et annoncent le contrôle disponible au bon moment.

Les informations passent par plusieurs canaux : texte, forme, son et éventuellement vibration. Les options permettent de réduire secousses, flou, flashes, aberrations et déplacements de caméra non nécessaires. La taille des textes et sous-titres reste modifiable.

L'entraînement explique une surface gravitationnelle à la fois, puis ajoute un changement d'époque. Il permet de recommencer sans délai de match. Le joueur voit la différence entre une route qui lui est interdite et une route compatible avec un véhicule différent. La difficulté des bots et les aides d'apprentissage n'affectent pas les règles d'une partie compétitive partagée.

## 15. Une première expérience de vingt à trente minutes

La première séquence commence dans une zone stable de Vesper. Le joueur marche, vise, interagit et rejoint un allié. Il traverse ensuite un couloir dont le sol remonte progressivement sur un mur. Un repère fixe montre que sa position change, tandis que son arme et son HUD restent compréhensibles.

Il observe le premier avertissement temporel sans être sous le feu. Le présent devient futur ; un passage annoncé s'ouvre. Il réalise une interaction d'objectif puis rejoue ce même espace avec quelques adversaires d'entraînement. Le tutoriel peut être quitté ou relancé par chapitre.

Une partie d'essai utilise ensuite la petite City. Au débriefing, le jeu explique une contribution réussie et un repère manqué. L'objectif de cette séquence est que le joueur sache décrire les règles avec ses propres mots et veuille essayer un autre angle, pas qu'il ait mémorisé une liste de capacités.

## 16. Production et définition d'une version réussie

La première étape réunit des blocs de niveau simples, deux époques, une arme par faction, un objectif, une surface de gravité et des règles réseau vérifiables. Un véhicule léger n'arrive qu'après la résolution correcte des déplacements de joueurs. Les détails artistiques se développent sur ce socle.

On considère la preuve du cœur réussie lorsque les joueurs comprennent pourquoi une route change, évitent une collision temporelle sans connaître le code, savent attaquer et contrer une position sur paroi et terminent une manche cohérente. Un rendu spectaculaire ne compense pas une règle illisible.

Le [plan de production et de validation](conception/PRODUCTION_ET_VALIDATION.md) définit les lots, la sauvegarde, les conditions réseau, les budgets à mesurer et les critères de passage vers 12 contre 12. Le dossier actuel constitue la base documentaire de cette production. Les builds, captures observées et résultats de tests seront ajoutés lorsqu'ils existent.

## 17. Carte de lecture

| Pour décider de… | Document de référence |
| --- | --- |
| La vision et les limites du concept | Cette bible |
| Une transition, une collision ou une règle de déplacement | [Temps, gravité et combat](conception/TEMPS_GRAVITE_COMBAT.md) |
| Un objectif, une manche, un niveau ou un contrat | [Modes, cartes et missions](conception/MODES_CARTES_MISSIONS.md) |
| Une arme, un rôle, un véhicule et son contre-jeu | [Factions, arsenal et véhicules](conception/FACTIONS_ARSENAL_VEHICULES.md) |
| L'ordre d'implémentation et la preuve d'une fonctionnalité | [Production et validation](conception/PRODUCTION_ET_VALIDATION.md) |
| L'origine d'une idée | [Sources et décisions](SOURCES_ET_DECISIONS.md) |

En cas d'évolution, modifier le document qui porte la règle puis reporter sa conséquence dans la bible. Les paramètres de prototypage ne doivent pas diverger entre le catalogue, les modes et les données de jeu futures.
