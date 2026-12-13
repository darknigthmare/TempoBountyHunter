# TempoBountyHunter — Modes, cartes et missions

**Version de conception : 1.0 — 13 décembre 2026.** City et Mothership prolongent directement le [NoName GDD de 2012](https://docs.google.com/document/d/10yOuroExoPvkw_0q1CpF1q2UsQ8mEZnXNg_FRDOMLpw/edit). Les secteurs détaillés, modes, missions et chiffres ci-dessous sont des propositions nouvelles pour leur développement. Aucun niveau jouable n'est certifié par ce document.

## 1. Une guerre lisible à travers les époques

Les deux factions disputent un territoire devenu instable. Le Corps de Rémanence cherche à reprendre ses villes et à empêcher l'extension du champ temporel. Le Concordat des Aïons protège son réseau d'ancrage et les installations qui le maintiennent. Les joueurs alternent les factions entre deux manches d'un même affrontement : ils découvrent les outils de l'adversaire et une carte ne décide pas à elle seule de leur rôle permanent.

Le joueur doit pouvoir formuler son intention en une phrase : « nous ouvrons ce relais, puis nous portons la charge au noyau » ; « nous défendons la salle de régulation jusqu'à la prochaine bascule ». Les objectifs principaux sont peu nombreux et visibles. La profondeur vient des routes, du soutien et du moment choisi, pas d'une accumulation de marqueurs secondaires.

Les changements d'époque sont régis par [Temps, gravité et combat](TEMPS_GRAVITE_COMBAT.md) : 90 secondes actives, alerte dans les douze dernières, puis deux secondes de transition commune pendant lesquelles l'horloge de manche et le combat sont suspendus. Les temps de victoire comparent les **secondes actives**, afin qu'une transition ne donne pas un résultat différent selon le client.

## 2. Formats et ordre de développement

| Format | Fonction | Population cible | État de conception |
|---|---|---:|---|
| Escarmouche de laboratoire | Vérifier tirs, lecture des surfaces et transitions | 1–8 personnes, bots d'essai | Premier outil, sans progression compétitive |
| Reconquête — City | Reprendre la ville et désactiver le dispositif | Prototype 4v4 ; cible 12v12 | Mode principal prioritaire |
| Sabotage — Mothership | Pénétrer le vaisseau et neutraliser son cœur | Cible 12v12, variante réduite à tester | Deuxième mode prioritaire |
| Extraction de contrat | Récupérer une cible et l'extraire sous opposition | 4v4 ou 8v8 selon carte | Extension après validation du socle |
| Opérations de chasse | Contrats scénarisés contre des adversaires contrôlés par le jeu | Solo et coopération 2–4 | Extension autonome en contenu, utilisant le même socle |

Les deux grands modes ne demandent pas deux jeux sans rapport : mêmes locomotions, mêmes ressources, même système d'époque et même catalogue. Le mode de laboratoire reste disponible aux développeurs et aux joueurs en partie privée pour apprendre. Il ne remplace pas l'objectif principal par un concours de statistiques.

La cible complète de City prévoit douze combattants par camp, répartis en trois escouades de quatre. Le prototype commence à quatre contre quatre dans un quartier fermé. Il ne simule pas douze joueurs imaginaires par des statistiques pour prétendre prouver le format final. Chaque augmentation de population exige de nouveaux essais de densité, de visibilité, de nombre de tirs croisés et de saturation des véhicules.

## 3. Reconquête — City

Les étapes à deux relais, acheminement et coupure décrites ci-dessous constituent la **variante complète 12v12**. Le prototype 4v4 possède sa propre configuration réduite, définie à la fin de cette section ; ses résultats restent séparés.

### Situation

Un dispositif alien occupe le centre de **Vesper**, nom de travail nouveau de la ville de **City**. Sa présence fait alterner l'architecture entre plusieurs états. Les humains avancent pour neutraliser ce dispositif ; les aliens protègent ses relais et son cœur. Les deux camps savent où se trouve l'objectif final. L'incertitude porte sur le chemin, la composition de l'escouade et le moment de l'attaque.

Une rencontre comporte deux manches de douze minutes actives réglementaires, avec la courte prolongation conditionnelle définie ci-dessous. Les humains attaquent et les aliens défendent ; les joueurs changent de faction à la seconde manche. L'équipement est choisi à nouveau dans les rôles correspondants. Aucun objet de match ni budget de véhicule n'est reporté d'une manche à l'autre.

### Étape 1 : isoler le dispositif

Deux relais, A et B, alimentent le cœur. Ils sont accessibles en parallèle. Chaque capture complète vaut 200 points de progression du scénario. Les deux doivent être neutralisés avant l'ouverture de l'étape suivante. Une capture commence par une interaction à portée, puis se poursuit si les attaquants gardent la zone d'interface sans contestation. Le rôle Ingénieur peut faciliter la préparation, mais tout joueur peut accomplir la capture.

Le temps de capture de référence est de douze secondes sans contestation. La présence d'un défenseur dans le volume utile stoppe la progression ; une présence derrière trois murs ne suffit pas. Après huit secondes sans attaquant actif, le progrès incomplet régresse progressivement. Une capture achevée est acquise pour la manche. Les défenseurs ne recapturent pas secrètement le relais après que l'interface a annoncé son verrouillage.

### Étape 2 : acheminer le stabilisateur

Les relais neutralisés permettent de sortir un stabilisateur humain de son abri. Les attaquants doivent le déplacer sur une route jusqu'au périmètre du cœur. Il avance en présence d'au moins un allié et s'arrête lorsqu'un adversaire conteste son voisinage immédiat. Son trajet comporte trois checkpoints ; la progression entre eux est conservée selon une règle affichée, sans recul automatique infini qui rallongerait la manche artificiellement.

Cette étape vaut 300 points, proportionnels à la distance homologuée parcourue. Les changements d'époque ouvrent plusieurs routes locales mais gardent le même avancement logique. Le stabilisateur ne peut pas être poussé dans le vide, voler sur un plafond non prévu ou être caché par une collision de véhicule. Les lourds peuvent soutenir son passage sur les sections autorisées sans devenir le seul moyen de gagner.

### Étape 3 : couper le cœur

Au dernier checkpoint, les humains installent le stabilisateur et commencent une procédure de coupure. Celle-ci vaut les 300 derniers points. Deux consoles opposées permettent une action depuis des positions différentes, mais une seule progression commune existe. Le système ne récompense pas deux fois la même interaction et ne demande pas que deux joueurs particuliers restent simultanément connectés.

Le temps de coupure de référence est de vingt secondes cumulées sans contestation. La progression se stabilise à trois paliers visibles afin qu'une attaque réussie conserve une trace utile, tout en laissant aux défenseurs des occasions de renverser la situation. Le dernier palier est contestable jusqu'à sa complétion. À 1 000 points, la coupure réussit, le champ se stabilise et la manche se termine.

### Chronomètre, prolongation et classement

Le chronomètre ne gagne pas de minutes bonus au franchissement d'une étape. La durée réglementaire reste douze minutes actives. À zéro, une action offensive réellement en cours peut ouvrir une unique prolongation de vingt secondes au maximum. Elle cesse après trois secondes consécutives sans attaquant engagé dans l'objectif actif. Courir vers l'objectif depuis l'autre bout de la carte ne suffit pas ; un véhicule vide ne maintient pas la prolongation. Cette prolongation n'est pas renouvelée lorsqu'une étape se termine ; la manche ne dépasse donc jamais douze minutes et vingt secondes actives.

Si les deux équipes terminent les 1 000 points, le meilleur temps actif gagne. Si une seule termine, elle gagne. Si aucune ne termine, le total de progression le plus élevé l'emporte. Une capture partielle compte proportionnellement dans la valeur de son relais ; le serveur enregistre le meilleur total atteint **au même instant**, sans additionner des records partiels observés à des instants différents. Les valeurs sont conservées en unités fines pour éviter qu'un arrondi d'affichage décide du résultat. À progression égale, le temps le plus court auquel cette progression maximale a été atteinte départage ; si les résultats sont encore strictement égaux, le match est nul. Le nombre d'éliminations ne départage pas une mission d'objectif.

### Configuration réduite du prototype 4v4

La configuration de référence `city_4v4_v0.1` utilise une portion de la gare et de la place du dispositif, uniquement au présent et au futur. Elle comprend **un relais valant 500 points**, puis **la coupure du noyau valant 500 points**. Elle ne comporte ni second relais, ni escorte du stabilisateur, ni véhicule lourd. La capture du relais ouvre directement l'accès au noyau ; le stabilisateur existe alors comme équipement fixe déjà préparé dans la zone de coupure.

Les interactions gardent initialement douze secondes pour le relais et vingt secondes cumulées pour le noyau, ainsi que les règles de contestation, de paliers et de persistance correspondantes. Deux manches avec inversion des factions sont jouées. La durée réglementaire de référence reste douze minutes actives par manche et la prolongation conditionnelle unique reste limitée à vingt secondes. Si les essais conduisent à raccourcir cette durée ou à modifier une interaction, cette modification produit une nouvelle version de configuration explicitement inscrite au débriefing.

Le score du prototype est donc lui aussi présenté sur 1 000 points, mais ses tableaux, records, statistiques et résultats sont identifiés **City 4v4** et conservés séparément de la variante complète. Un score ou un temps 4v4 ne devient jamais un record 12v12 par simple conversion. La version de carte, le nombre de joueurs, les époques et la configuration de règles accompagnent chaque résultat. Les essais évaluent ainsi la boucle réduite réellement jouée, sans revendiquer l'équilibre ou la complétion de la grande carte.

## 4. City : structure du niveau

La carte se compose de cinq ensembles liés, reconnaissables dans chaque époque : le dépôt d'arrivée, la gare, le boulevard, le forum administratif et la place du dispositif. La progression des zones de réapparition suit les étapes, sans téléporter une équipe dans le dos de l'autre. Les défenseurs disposent d'une retraite lisible ; les attaquants doivent encore traverser un espace contesté.

| Secteur | Passé | Présent | Futur | Fonction de combat |
|---|---|---|---|---|
| Dépôt d'arrivée | Atelier et cour de service | Poste humain improvisé | Ossature consolidée sous abri | Départ sûr et apprentissage des repères |
| Gare | Hall ouvert et passerelles de maintenance | Quais endommagés, voies obstruées | Supports alien attachés aux verrières | Relais A, verticalité courte et lisible |
| Boulevard | Chaussée continue, commerces fermés | Barricades et carcasses | Chenal entre arcs de sustentation | Route principale des véhicules homologués |
| Forum | Bureaux, cour et galerie couverte | Refuge évacué et centre de coordination | Façades utilisées comme planchers locaux | Relais B, flanc de l'infanterie |
| Place du dispositif | Place civique traversée par l'anomalie | Cratère, installations de fortune | Couronne d'ancrage mature | Finale autour du cœur commun |

Le dispositif possède une manifestation dans toutes les époques du match. Son origine peut appartenir à l'invasion, mais le champ projette son ancrage dans le passé de la zone. Cette règle permet de garder un objectif cohérent sans supposer que le joueur efface toute la mission en rejoignant un temps où la machine n'aurait pas encore existé.

Chaque secteur offre une voie au sol, une voie élevée et un passage de contournement plus étroit. Une de ces voies peut changer de rôle selon l'époque, mais deux restent utilisables. Les lignes de tir ne traversent pas toute la carte. Un tireur placé sur un toit ne doit pas couvrir à la fois la sortie des attaquants, les deux relais et la finale.

### Trois situations caractéristiques

**Gare, présent vers futur.** Une escouade prépare le relais A. Elle voit que la verrière brisée sera remplacée par une structure gravitationnelle. Deux joueurs gardent le hall, un Éclaireur observe la sortie et un Percuteur se prépare au plafond. Le changement ouvre une possibilité d'attaque pour les deux camps. Le défenseur entend l'arrivée sur le nouveau support et peut se replier au lieu de subir une élimination sans information.

**Boulevard, futur vers passé.** Le stabilisateur progresse entre les arcs alien. La prochaine bascule ouvre la chaussée mais supprime une partie de la couverture haute. Les humains choisissent de faire avancer un véhicule avant la transition ou d'attendre l'infanterie. Les aliens peuvent préparer une position antichar, au prix d'abandonner momentanément une voie d'infiltration. Aucun camp ne reçoit automatiquement un véhicule neuf lors du changement.

**Place finale.** La console sud est exposée au sol tandis que la console nord demande un détour par une façade. Les deux alimentent la même coupure. Les attaquants feignent une poussée au sud, puis basculent leur effort. Le défenseur peut lire ce mouvement grâce aux repères et aux communications ; la solution ne consiste pas à deviner une salle cachée sans signalement.

## 5. Sabotage — Mothership

### Situation et format

Les humains ont réussi à pénétrer dans un vaisseau mère, comme le proposait le GDD de 2012. **Matrice d'Éclipse** est le nouveau nom de travail de ce navire, toujours identifié par l'alias de carte **Mothership**. Le mode transforme cette idée en une opération de sabotage par étapes. Les aliens protègent le navire et tentent d'épuiser le temps disponible. Deux manches de dix minutes actives réglementaires sont jouées avec inversion des factions.

Le vaisseau possède trois états : avant son intégration complète au réseau temporel, fonctionnement de guerre actuel, puis état futur endommagé par l'instabilité du cœur. Ce futur n'est pas la preuve que les humains ont déjà gagné : plusieurs causes peuvent produire ces dommages. Le résultat de la manche reste déterminé par les actions des joueurs.

### Objectifs

La première étape consiste à ouvrir la cloison du sanctuaire technique. Deux accès offrent des approches différentes : voler une clef de maintenance à un terminal secondaire ou maintenir une procédure d'ouverture plus bruyante sur le sas principal. Ces routes conduisent au même progrès de 250 points ; on ne cumule pas les deux pour contourner la mission.

La deuxième étape neutralise deux régulateurs situés dans les ailes opposées du vaisseau. Chacun vaut 200 points. Les attaquants peuvent répartir leurs escouades ou concentrer leur force. Un régulateur désactivé reste acquis, mais ouvre une nouvelle ligne de défense plus proche du cœur. Le mode déplace ainsi le front sans demander de vider intégralement chaque couloir.

La troisième étape arme une charge de rupture et la maintient jusqu'à l'achèvement de sa séquence. Elle vaut 350 points : 150 pour un armement de huit secondes actives, puis 200 proportionnels à l'avancement d'un compte à rebours de trente secondes actives. Les défenseurs peuvent interrompre l'armement avant le verrouillage final, puis désamorcer depuis la console d'urgence par une interaction continue de huit secondes. Recevoir des dégâts significatifs, quitter la console ou lancer une autre action interrompt cette interaction. Le compte à rebours continue pendant une tentative de désamorçage ; il est suspendu uniquement pendant une bascule temporelle globale.

Un désamorçage achevé désactive la charge et exige un nouvel armement, sans attribuer une deuxième fois les points de progression. Le meilleur progrès simultané déjà atteint reste le repère du classement ; les répétitions ne peuvent pas dépasser 350 points pour cette étape. Si un désamorçage s'achève exactement à l'instant de détonation, il est traité d'abord dans l'ordre autoritaire des événements : un seul résultat est publié. Tous les clients voient le même compte à rebours et le même verdict.

À zéro au chronomètre de manche, seule une charge déjà armée prolonge la manche jusqu'à son explosion ou son désamorçage. Une tentative d'armement non achevée ne crée pas une prolongation sans fin. Une explosion valide termine la mission et lance une courte évacuation de présentation ; courir vers la navette après la victoire ne peut pas transformer rétroactivement une victoire en défaite. Une variante future pourra rendre l'extraction décisive, mais elle devra être nommée et expliquée séparément.

Les départages reprennent la logique de City : complétion, progression maximale, puis temps actif pour l'atteindre, et égalité possible. Le progrès de la dernière étape est calculé dans une métrique commune, en distinguant armement et maintien du compte à rebours. Le score de défense ne dépend pas de tuer plusieurs fois le même joueur près d'un sas.

## 6. Mothership : architecture et gravité

| Secteur | Identité | Transformation utile | Contrainte de lisibilité |
|---|---|---|---|
| Hangar d'intrusion | Coques suspendues et sas de service | Niveaux de cargaison et ponts mobiles | Horizon d'accueil stable, pas de roulis dès l'apparition |
| Jardin de membranes | Filtration biologique et lumière diffuse | Parois devenant ponts de traversée | Silhouettes distinctes des éléments décoratifs |
| Galerie annulaire | Passage autour d'une chambre centrale | Sections de sol passant sur les murs | Repère central toujours identifiable |
| Ailes des régulateurs | Deux salles techniques opposées | Accès courts au prix d'une exposition accrue | Aucun cul-de-sac obligatoire selon l'époque |
| Sanctuaire du cœur | Volume vertical monumental | Anneaux de couverture et accès alternés | Interfaces d'objectif présentes dans chaque état |

Le vaisseau peut produire un sentiment de grandeur sans être immense partout. Une galerie annulaire lisible précède un grand volume vertical. Les espaces de repos sensoriel gardent un sol classique, une lumière stable et des sons moins denses. Les sections au plafond apparaissent comme des options tactiques reliées au trajet principal.

Les véhicules lourds de City ne sont pas importés dans les couloirs du vaisseau par défaut. Les exosquelettes ou petits châssis autorisés disposent de secteurs adaptés, avec une limite de simultanéité et des positions où l'infanterie peut se protéger. Le catalogue complet reste une réserve de contenu ; chaque carte sélectionne les véhicules dont elle peut accueillir la silhouette et les contres.

## 7. Extraction de contrat

Ce mode futur met en scène un objet ou une cible de mission contestée : enregistreur temporel, coffre de preuves, balise vivante ou composant expérimental. Un seul objet actif existe. Les équipes doivent l'identifier, le transporter puis sécuriser une extraction. Le temps ne crée pas trois copies récupérables du même objet.

Un porteur garde son arme secondaire et une mobilité suffisante, mais ne peut utiliser les équipements lourds qui rendraient sa protection automatique. Son emplacement exact n'est pas révélé en permanence ; la balise émet à intervalles annoncés et la zone générale reste connue. Un objet lâché possède un retour de sécurité prévu si sa position devient inaccessible, sans revenir arbitrairement dans le camp qui perd.

La configuration de référence est une manche de huit minutes actives, avec une seule extraction gagnante. Si l'objet n'est pas extrait, le résultat est nul ; les déplacements répétés de quelques mètres ne deviennent pas un score exploitable. Les récompenses de compte reconnaissent l'assistance et les tentatives utiles sans transformer ce mode en ferme d'expérience.

Les zones d'extraction changent de disponibilité selon les époques mais restent annoncées au moins un cycle à l'avance. Chacune dispose de plusieurs approches. Le transporteur ne se trouve pas condamné à attendre un point unique tenu par toute l'équipe adverse. La coopération autour du porteur doit créer la tension, pas l'opacité d'un système de sortie caché.

## 8. Opérations de chasse en solo et coopération

Cette extension donne plus d'espace au nom TempoBountyHunter. Un groupe de un à quatre chasseurs reçoit un contrat et prépare son chargement. Les humains et les aliens peuvent disposer de leur propre série de missions, racontant le même conflit depuis des points de vue différents. Les règles temporelles et la gravité restent communes avec le multijoueur ; le jeu ne change pas soudain en une simulation de voyage sans contraintes.

Une opération se déroule en quatre moments : préparation brève, approche libre dans un secteur, résolution du contrat, extraction ou retour de mission. La cible peut être récupérée vivante, neutralisée ou remplacée par des preuves selon les clauses du contrat. Les critères sont visibles avant le départ. Une difficulté élevée ajoute des choix tactiques et une coordination plus exigeante, plutôt que multiplier uniquement les points de vie.

Les bots doivent suivre les mêmes accès, devoirs de visibilité et fenêtres temporelles que les joueurs. Ils ne poursuivent pas une cible à travers un mur qui n'existe que pour eux. Leurs réactions télégraphient leurs intentions ; un spécialiste qui prépare une interruption de console doit être identifiable. Le mode solo doit offrir des moyens de gérer les actions concurrentes, sans exiger quatre mains pour deux interrupteurs éloignés.

### Six contrats développés

| Contrat | Objectif et complication | Usage du temps | Réussite et conséquence |
|---|---|---|---|
| Le témoin de la gare | Retrouver un technicien portant des données et l'escorter | Son chemin de fuite change avec les passerelles | Extraction du témoin ou récupération explicite de ses données ; résultat narratif distinct |
| Trois traces, une cible | Identifier un saboteur parmi plusieurs signatures | Les indices des trois époques convergent vers une seule identité | Capture correcte, sans récompenser une élimination aveugle de chaque suspect |
| Le convoi sans route | Acheminer une caisse stabilisée | Le boulevard ne garde pas les mêmes abris | Livraison avec état de cargaison conservé, route choisie enregistrée |
| La chambre qui respire | Récupérer un composant dans le vaisseau | Les membranes créent des fenêtres d'accès | Retour avec le composant ; fermeture annoncée et issue de secours |
| Le tripod immobile | Immobiliser un marcheur pour prélever son noyau | Ses zones de tir dépendent des structures autour de lui | Modules neutralisés dans un ordre au choix, puis extraction sous pression |
| Dette de rémanence | Retrouver une équipe disparue près d'un relais | Des traces persistantes permettent de distinguer événements et illusions | Sauvetage ou preuve récupérée ; choix affectant le contrat suivant, pas les statistiques PvP |

Chaque contrat est conçu comme une mission réutilisable avec variantes contrôlées : point de départ, escorte différente, route interdite ou comportement de cible. Il ne suffit pas de changer le nom de l'objet pour annoncer une nouvelle campagne. Les variantes conservent une difficulté lisible et un parcours de secours.

## 9. Quatre territoires d'extension

Les lieux suivants enrichissent la direction du jeu mais ne sont pas inclus dans la promesse du premier prototype.

**Le port de rémanence** utilise des quais, des grues et des coques comme supports temporels. Le passé offre de grandes surfaces de chargement, le présent des épaves et le futur des stations d'ancrage suspendues. Il sert surtout les véhicules de transport et une extraction mobile. Son risque principal est l'absence de réception sûre au-dessus de l'eau ; toutes les routes doivent être homologuées avant une ouverture au public.

**L'observatoire fracturé** place une antenne humaine sur un relief rocheux colonisé par le champ alien. Ses axes de vision changent avec les dômes et passerelles. Le niveau privilégie la reconnaissance, les messages d'escouade et une progression de crête en crête. Les longues lignes de tir sont segmentées par des couverts communs, afin qu'une seule arme de précision n'interdise pas la moitié de la carte.

**Les archives enfouies** forment un complexe souterrain visible sous trois usages successifs. Les murs devenus sols donnent des accès aux salles de données. Le scénario peut concerner un coffre de preuves ou la capture d'un opérateur. Les étages reçoivent des repères simples ; une carte de couloirs identiques retournés serait spectaculaire mais inutilisable.

**Le chantier orbital** présente des structures inachevées, puis actives, puis disloquées. Il permet de raconter l'origine technique du conflit et de tester des opérations à faible effectif. Les zones de vide restent des dangers annoncés et les volumes de gravité comportent des sorties. Le jeu n'ajoute pas pour cette seule carte un vol spatial complet qui détournerait la production du cœur déjà établi.

## 10. Contrats secondaires de match

Un contrat secondaire compétitif porte sur un lieu ou une action, rarement sur le nom d'un joueur. « Couper la surveillance du boulevard » demande une interaction exposée ; « ramener le noyau d'un drone » exige une récupération sur une route utile ; « tenir la galerie pendant une bascule » favorise la coopération et l'anticipation. La récompense ne doit pas obliger l'équipe à abandonner le dispositif principal.

Un seul contrat secondaire prioritaire est affiché par escouade. Le joueur peut masquer sa présentation sans perdre les messages de mission essentiels. Les récompenses en match sont temporaires et bornées. Les contrats de compte persistent uniquement comme progression cosmétique ou reconnaissance de maîtrise, de façon à préserver l'équité entre un nouveau joueur et un habitué.

Le système évite les ordres incompatibles : défendre un relais ne doit pas coexister avec un contrat invitant toute l'équipe à l'abandonner. Les joueurs éliminés plusieurs fois ne deviennent pas une cible de prime toujours plus rentable. Un chasseur performant peut être signalé comme menace tactique pendant une courte durée, sans transformer sa localisation en information permanente pour tout le serveur.

## 11. Apprentissage et premières 20–30 minutes

Le premier parcours commence dans une cour au sol stable. Le joueur apprend à tirer, à se déplacer et à interagir avec un relais. Une première bascule change un pont proche, sans adversaire actif. Le joueur observe ensuite un itinéraire mural depuis une position sûre, puis l'emprunte et choisit son option de confort.

Le second exercice introduit une opposition contrôlée dans une cellule comportant deux voies. L'adversaire tente une attaque annoncée par le prochain changement d'époque. Le joueur n'a pas besoin de gagner un duel pour comprendre la leçon : rejoindre une couverture prévue ou fermer une voie suffit. Le dernier exercice rassemble une petite équipe de bots autour d'un relais et d'un court acheminement.

Une première partie guidée utilise City en quatre contre quatre, avec un relais et le noyau, présent et futur, sans véhicule lourd. Le jeu montre après la partie deux ou trois décisions utiles : une anticipation réussie, une assistance d'objectif, une mauvaise position avant transition. Il ne réduit pas l'apprentissage à un classement d'éliminations.

## 12. Critères d'une carte prête à jouer

Chaque carte possède un dossier d'accès par époque, une liste de supports correspondants, des réceptions de secours et la sélection explicite des véhicules autorisés. Les chemins de l'objectif actif doivent être parcourus avec chaque rôle et chaque option de confort. Les réapparitions, zones de véhicule et plateformes de réception sont contrôlées aux effectifs prévus, y compris lorsque plusieurs joueurs arrivent simultanément.

La validation demande aussi une lecture humaine. Un joueur doit identifier un lieu après sa transformation, comprendre pourquoi son trajet a changé, percevoir au moins une réponse à une position défensive et reconnaître ce que son équipe doit faire ensuite. Si tous les débutants se perdent dans la même galerie ou meurent au même point de réception, le problème appartient au niveau, pas au manque de tutoriels.

Les temps, tailles d'équipes et répartitions d'objectifs sont conservés dans des configurations identifiées par version. Les résultats d'une configuration quatre contre quatre ne prouvent pas l'équilibre d'une version douze contre douze. Le passage à davantage de contenu se fait après des parties observées et documentées, avec les difficultés encore ouvertes clairement indiquées.
