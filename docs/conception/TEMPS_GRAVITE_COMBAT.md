# TempoBountyHunter — Temps, gravité et combat

**Version de conception : 1.0 — 13 décembre 2026.** Ce document définit le comportement à construire et à éprouver. Il ne décrit pas un moteur déjà fonctionnel. Les valeurs sont des réglages de départ pour les essais, pas des résultats mesurés.

## 1. Origine et intention jouable

Le [NoName GDD de 2012](https://docs.google.com/document/d/10yOuroExoPvkw_0q1CpF1q2UsQ8mEZnXNg_FRDOMLpw/edit) propose un jeu multijoueur opposant des humains du futur à une espèce extraterrestre liée au temps. Il cite le passé, le présent, le futur, les murs et les plafonds, puis une ville bouleversée par un dispositif alien et un vaisseau mère infiltré. L'utilisateur a confirmé le 13 décembre 2026 que **TempoBountyHunter est le dépôt de NoName**. Cette association est désormais explicite.

La règle directrice développée ici est : **gagner une bataille en comprenant comment le même lieu change d'époque et d'orientation**. La connaissance de la carte sert autant que la précision. Un joueur peut anticiper l'ouverture d'une passerelle, contourner un point défendu en empruntant sa façade, puis coordonner son arrivée avec une escouade restée au sol. Il voit les signes qui permettent cette décision ; il ne devine pas une transformation arbitraire.

Les noms des factions, les règles précises, les durées, les classes et les dispositifs d'équilibrage ci-dessous sont de nouveaux choix de conception. « Quatre dimensions », dans le texte ancien, devient une intention d'espace et de temps manipulables ; cela ne signifie pas que le jeu promet une simulation mathématique d'un espace à quatre dimensions.

## 2. Contrat de base

| Élément | Règle de conception |
|---|---|
| Vue principale | Première personne ; clavier/souris et manette |
| Premier terrain d'essai | City, quatre contre quatre, présent et futur |
| Format complet visé | Douze contre douze, escouades de quatre |
| Trois époques | Passé → Présent → Futur → Passé |
| Durée d'une époque | 90 secondes actives ; les 12 dernières annoncent le changement |
| Transition | 2 secondes supplémentaires, communes à tous, simulation de combat suspendue |
| Voyage temporel | Bascule collective du champ de bataille actif |
| Gravité | Surfaces et volumes balisés, accessibles selon les mêmes règles fondamentales aux deux camps |
| Ressources | Santé, munitions, chaleur et états conservés lors d'une bascule |
| Entraînement | Solo avec cibles et bots, puis matchs privés ; fonctionnalités à produire |

Ces durées constituent une configuration de référence versionnée. La cadence doit pouvoir être modifiée en test sans changer le sens du système. La phase de prototype n'introduit que deux époques pour vérifier la lisibilité et les collisions avant d'en ajouter une troisième. Le format douze contre douze ne se contente pas de remplir la même petite carte avec davantage de joueurs : il ouvre davantage de voies, d'objectifs secondaires et d'espaces pour les véhicules.

## 3. Ce que représentent les trois époques

Le passé est l'état du lieu avant l'invasion, le présent son état au moment de la rupture et le futur un avenir possible stabilisé temporairement par le dispositif alien. Ce futur peut être reconquis ; il n'annonce pas une victoire obligatoire des aliens. Le joueur est transporté avec son équipement et garde son âge. Le système transforme le théâtre d'opérations, sans réécrire en boucle l'identité des combattants.

Les grands repères restent reconnaissables : même place centrale, même entrée de gare, même noyau du vaisseau. Leurs volumes secondaires changent. Une avenue praticable dans le passé devient une rue encombrée dans le présent et une voie couverte par des structures alien dans le futur. Chaque état possède au moins deux chemins utilisables vers l'objectif actif et un chemin accessible sans passage au plafond.

Les époques ne sont pas trois bonus globaux de faction. Le futur peut faciliter un itinéraire alien tout en exposant son point d'arrivée à une ligne de tir humaine. Le passé peut rouvrir une chaussée utile aux véhicules humains mais supprimer leur couverture. Les accès décisifs restent annoncés et contestables. Un camp ne gagne pas simplement en attendant « son » époque.

## 4. Cycle temporel et annonces

Pendant les 78 premières secondes, l'époque est stable. La prochaine époque reste visible dans une petite frise ; les joueurs peuvent donc planifier leur mouvement bien avant l'alerte. À douze secondes de la bascule, un signal spatial traverse les structures concernées. L'interface montre le compte à rebours, le nom de l'époque suivante et les risques immédiats du support occupé.

L'aperçu d'un changement montre seulement la géométrie à venir et ses cheminements. Il ne révèle ni la silhouette d'un ennemi caché, ni une mine inconnue, ni l'itinéraire secret d'un adversaire. Une option réduit les effets visuels tout en gardant les bordures, le texte et les sons nécessaires. Le signal est redondant : jamais une information importante transmise uniquement par une couleur ou par une vibration.

À zéro, le serveur arrête la simulation de combat sur une frontière commune. Les deux secondes de transition servent à modifier l'état du monde, appliquer les correspondances et présenter le nouvel espace. Les joueurs ne peuvent tirer, déplacer leur personnage, capturer, réparer ou changer d'équipement pendant cet intervalle. Les explosions, rechargements, soins en cours, délais de réapparition et compteurs d'objectif sont suspendus. Le chronomètre de manche est également suspendu. Une animation visuelle peut continuer ; elle ne produit aucun événement de combat.

La reprise rétablit la simulation pour tous au même instant. Aucun joueur n'obtient une invulnérabilité individuelle de sortie. Une connexion lente ne prolonge pas les deux secondes pour toute la partie : le client rejoint l'état courant ou reste momentanément spectateur jusqu'à disposer des données nécessaires. Une phase ne peut pas être retardée indéfiniment par un joueur ni relancée par une capture.

## 5. Deux états qui ne doivent pas se confondre

Le **monde d'époque** décrit les éléments reconstruits par la rupture : bâtiments, portes liées à une époque, couverts et routes. L'**état de match** conserve ce que les équipes ont réellement obtenu : relais capturés, progression du noyau, véhicules déjà détruits, munitions, contrats accomplis et dommages persistants définis pour la partie.

Chaque objet reçoit un statut explicite. Un volet de façade peut posséder un état différent dans chaque époque. Un relais d'objectif possède une seule identité partagée par les trois époques. Un véhicule appelé par une équipe reste le même véhicule avec les mêmes occupants et dégâts ; l'ancienne époque ne recrée pas une copie neuve. Une caisse de ravitaillement consommée ne réapparaît pas à chaque tour du cycle.

Les destructibles environnementaux conservent leurs dégâts **dans leur propre époque**. Un mur détruit au présent reste détruit lorsqu'on revient au présent. Si sa version future est structurellement différente, elle possède son propre état. Les objets majeurs dont la destruction doit affecter toute la partie utilisent un état partagé et une représentation cohérente dans chaque époque. Cette distinction apparaît dans l'outil de conception des niveaux et dans les effets visuels ; elle ne dépend pas d'une exception cachée écrite pour chaque scène.

## 6. Transfert des joueurs et prévention des collisions

Chaque cellule de combat possède des supports homologues : plancher, mur gravitationnel, plateforme, passerelle ou aire de véhicule. La position d'un joueur comprend le support logique, des coordonnées sur ce support, son orientation et son mouvement relatif. Une bascule commence par rechercher le support correspondant dans la prochaine époque.

L'ordre de résolution est déterministe : conserver la position lorsqu'elle reste libre ; appliquer la transformation du support correspondant ; utiliser une position de sécurité prévue dans la même cellule si la géométrie a disparu. Le système ne choisit pas un point de réapparition lointain, ne traverse pas un objectif fermé et ne place pas gratuitement le joueur derrière les lignes ennemies. Les positions de sécurité font partie du dessin du niveau et sont exposées aux mêmes menaces générales que la route d'origine.

Pour l'infanterie, la cible de conception est un déplacement correctif de douze mètres au maximum dans la même cellule. Ce seuil est une contrainte à vérifier en construction de carte. Il ne permet pas de promettre une téléportation de douze mètres depuis n'importe quelle position. Si une transformation exige davantage, la zone doit être redessinée, offrir une plateforme commune ou interdire clairement le passage avant l'alerte. Une carte sans solution pour tous ses emplacements autorisés échoue au contrôle de jouabilité.

Les emplacements de réception sont réservés en tenant compte des alliés et adversaires présents. L'ordre de réservation est stable pour une même situation, mais sa priorité tourne entre les joueurs au fil des transitions afin de ne pas favoriser le premier connecté. Deux combattants ne doivent pas être superposés ni rejetés à travers un mur. Une position de réserve ne peut pas servir de niche invulnérable : elle est visible et rejoint au moins deux issues normales.

Un joueur dans les airs conserve sa vitesse relativement au repère de la cellule lorsque l'espace existe encore. Si son volume d'arrivée est occupé par une nouvelle structure, il rejoint le point de réception prévu pour cette trajectoire ; son déplacement n'ajoute pas d'accélération. Les sauts permettant de franchir une porte verrouillée par cette correction sont considérés comme des défauts de carte. L'interface d'alerte indique lorsqu'un retour de sécurité sera nécessaire, ce qui encourage le joueur à rejoindre lui-même une bonne position.

## 7. Véhicules, équipages et objets transportés

Un véhicule et ses occupants sont transférés comme un groupe. Les places occupées, l'orientation de la tourelle, les dégâts par module, les réserves et la chaleur restent identiques. Aucun occupant n'est débarqué uniquement parce que le modèle extérieur change d'époque. Les aires de transfert des véhicules ont une enveloppe adaptée à leur taille, avec un accès et une sortie disponibles dans tous les états autorisés.

Les véhicules lourds restent sur des surfaces au sol homologuées. Le tank et le tripod ne montent pas automatiquement au plafond parce que l'infanterie le peut. L'araignée et certains petits châssis peuvent emprunter des routes gravitationnelles identifiées dans leur fiche. Une restriction se lit avant l'entrée ; un véhicule interdit ne doit pas découvrir son incompatibilité au milieu d'une bascule.

Les appareils volants ont des volumes aériens correspondants. Une nouvelle tour ne peut apparaître dans un couloir de vol sans annonce et sans volume de repli prévu. Une bascule ne ravitaille pas l'appareil, ne répare pas une pale et ne réinitialise pas une poursuite de missile. Les petits objets portés gardent leur identité et leur état. Un objectif transportable n'est jamais dupliqué dans deux époques.

Les véhicules détruits conservent leur état détruit. Leurs épaves suivent la politique explicite de la carte : obstacle partagé jusqu'à disparition temporisée, ou représentation par époque, toujours sans réapparition gratuite du châssis. Cette règle compte davantage que la persistance cosmétique de chaque fragment.

## 8. Tirs, explosions et dangers pendant une bascule

Les impacts validés avant la frontière de transition sont résolus avant le gel. Les tirs demandés après attendent la reprise ou sont rejetés s'ils appartiennent à un ancien état d'entrée. Le serveur associe chaque événement à une époque et à son instant ; il ne réévalue pas un tir ancien contre une paroi appartenant à une époque future.

Les projectiles encore en vol conservent vitesse, durée restante, cible éventuelle et appartenance. Ils utilisent la correspondance de leur cellule comme les autres objets dynamiques. Un projectile qui rencontre immédiatement une nouvelle surface produit un impact sur cette surface à la reprise, selon son type. Une grenade conserve sa mèche suspendue ; elle n'explose pas pendant les deux secondes de gel et ne gagne pas une nouvelle mèche complète. Si le transfert de son support impose un point de sécurité, elle est déplacée avec les objets de la même zone, jamais sélectionnée pour apparaître près d'un ennemi précis.

Un missile guidé conserve son verrouillage seulement si la cible transférée reste dans les conditions ordinaires de suivi. Une couverture nouvelle peut rompre la ligne de vue : c'est un usage tactique lisible du changement de décor. Elle n'efface pas un verrouillage arbitrairement pour rendre une faction intouchable. Les fumées et champs persistants gardent leur durée restante ; leur volume est recalculé dans la géométrie actuelle.

Les pièges attachés à un support disparu suivent un ancrage de réserve annoncé dans leur cellule ou se désactivent jusqu'au retour de ce support, selon la catégorie déclarée. Ils ne sont jamais remboursés silencieusement et ne se déplacent pas derrière un adversaire. Les pièges servant un objectif essentiel utilisent des supports partagés afin que le joueur ne perde pas son seul contre à une menace lors d'une transition.

## 9. Gravité : apprendre des routes, pas lutter contre la caméra

La gravité est organisée en routes et en volumes locaux, pas en un bouton qui permet de choisir n'importe quel mur. Une piste comporte une entrée, un support continu et une sortie. Les humains l'utilisent grâce à leur équipement d'adhérence ; les aliens grâce à un organe ou dispositif équivalent. Les différences de faction concernent la façon d'exploiter l'itinéraire, pas le droit exclusif de voir les règles.

Une entrée active présente un motif directionnel, un son identifiable et une indication d'interaction. En l'empruntant, le joueur rejoint le repère du support selon une courbe d'orientation bornée. Marcher sur un mur fait de ce mur le sol local. Le joueur peut ensuite avancer, reculer, se pencher et viser avec des commandes cohérentes. Une sortie doit être visible avant de s'engager ; un passage ne doit pas laisser un nouveau joueur captif au plafond.

Un saut conserve le dernier repère local jusqu'à l'entrée dans un nouveau volume homologué. Le jeu ne change pas de « bas » plusieurs fois par seconde en longeant une jonction. Les volumes comportent une marge empêchant ces oscillations. Les collisions, projections de grenade, bruits de pas et cadavres suivent le même repère. Une capacité de répulsion ne doit pas envoyer un joueur dans un volume sans solution de retour.

Trois présentations sont prévues : rotation continue réduite ; rotation graduelle avec stabilisation du réticule ; transition brève masquée par un effet discret. Elles aboutissent au même support, au même instant et avec la même vulnérabilité. Les options de confort ne raccourcissent pas une traversée ni ne révèlent une cible supplémentaire. Aucun score n'exige de garder les secousses ou le roulis décoratif.

La mini-carte indique séparément la position dans le plan du quartier et l'altitude/orientation. Les alliés au plafond portent un petit indicateur de support. Le son reste spatialisé selon leur position réelle ; des sous-titres directionnels facultatifs rendent les informations essentielles accessibles. Le récit peut rendre cette architecture étrange, mais les informations de combat doivent rester compréhensibles.

## 10. Combat et quatre rôles par faction

Le tir vise des engagements lisibles où le déplacement et la couverture laissent une possibilité de réponse. Les valeurs définitives de santé, recul et dégâts seront fixées par les essais du prototype. Les protections ont des catégories compréhensibles ; elles ne s'empilent pas en pourcentages opaques via la progression de compte. Les armes lourdes présentent une préparation, un bruit ou un coût qui annonce leur danger.

| Rôle humain | Rôle alien | Contribution principale | Limite nécessaire |
|---|---|---|---|
| Assaut | Percuteur | Ouvrir un passage, tenir une fenêtre de pression | Dépend du ravitaillement et s'expose en s'avançant |
| Reconnaissance | Éclaireur | Lire les voies, renseigner l'escouade, harceler | Ne voit pas en permanence à travers les murs |
| Soutien | Tisseur | Maintenir le groupe, aider une récupération, fournir une zone de repli | Ne gagne pas un duel simplement grâce à des soins sans limite |
| Ingénieur | Architecte | Véhicules, interfaces, réparation et outils de terrain | Actions importantes interrompables et lisibles |

Chaque rôle possède une arme principale, une arme secondaire et un petit ensemble d'outils défini dans le catalogue. Le choix crée une responsabilité sans rendre un joueur indispensable : un objectif reste manipulable par tous, avec des avantages de rôle mesurés. Une équipe sans Ingénieur peut terminer City ; elle prend davantage de risques pour réparer un véhicule ou neutraliser un verrou.

Les capacités de reconnaissance affichent leur durée, leurs conditions et une possibilité de contre. Les champs de soutien sont localisés et destructibles ou temporaires. Une réparation ne restaure pas instantanément un véhicule sous le feu. Les défenses placées ont un plafond par joueur et par équipe ; abandonner un objet ne permet pas de contourner ce plafond. Les restrictions de rôle éventuelles appartiennent à la configuration du mode et sont visibles dans le salon.

## 11. Blessures, élimination et retour au combat

La priorité est le rythme de l'affrontement. Une mise hors de combat peut ouvrir une courte récupération par un allié dans les modes qui l'autorisent. Cette récupération exige de tenir la position et expose les deux joueurs ; elle n'apparaît pas comme un bouton de résurrection instantanée sans contre. Un joueur peut choisir de réapparaître après le délai minimal plutôt que rester prisonnier d'un état d'agonie prolongé.

Les éliminations rapportent de l'information et une respiration tactique, mais les objectifs donnent la majorité du score de contribution. Les assistances liées à un repérage utile, à la réparation, au transport et au soutien sont visibles. Une boucle entre complices qui se blessent, se soignent et recommencent ne produit pas une progression illimitée. Les actions répétées sur la même victime ou le même objet dans un intervalle court voient leur récompense plafonnée.

La réapparition se fait en vagues, dans des zones disposant de plusieurs sorties et d'une protection limitée à leur intérieur. Franchir une sortie retire la protection avant de pouvoir tirer dans l'espace contesté. Tirer depuis la zone protégée n'est pas possible. Le système de sécurité évite de placer un joueur sous un tir immédiat, sans le téléporter près d'un objectif ennemi. Les points avancés nécessitent une voie d'accès et peuvent être désactivés lorsque leur environnement est réellement dominé.

## 12. Contrats, ressources et discipline collective

Le mot BountyHunter prend une forme concrète : les unités reçoivent des contrats de capture de données, récupération d'artefacts, neutralisation d'une infrastructure ou identification d'une cible. En match compétitif, ces contrats restent au service du scénario. Une équipe ne doit pas perdre volontairement son objectif pour maximiser une progression personnelle.

Un contrat secondaire doit être réalisable sur une route utile à l'assaut ou à la défense. Sa récompense est plafonnée et partagée pour l'avantage de match : information temporaire, accès alternatif, réduction d'un délai de soutien. Il ne donne pas une multiplication permanente des dégâts. Une équipe en avance n'obtient pas, par simple effet boule de neige, davantage de tout ce qui lui permet déjà de dominer.

Le budget de déploiement des véhicules appartient au mode. Il comporte un flux minimal indépendant des éliminations afin que l'équipe dominée conserve une réponse. Le plafond de simultanéité empêche une accumulation de lourds. Les contrats peuvent ouvrir un choix tactique, jamais supprimer les limites physiques prévues par la carte. Les récompenses de compte servent surtout à reconnaître la maîtrise et à personnaliser les équipements.

## 13. Autorité réseau et visibilité des erreurs

La conception prévoit un serveur autoritaire pour les positions, objectifs, ressources, transitions et résultats. Le client peut anticiper un déplacement pour la fluidité, mais ne décide pas seul qu'une bascule lui a rendu ses munitions ou qu'une cible a été touchée. Chaque état porte un identifiant de phase et un compteur de transition pour rejeter les événements devenus incohérents.

Les tirs historiques sont résolus dans la géométrie correspondant à leur événement, avec une fenêtre de compensation bornée. Une ancienne position ne doit pas autoriser à tirer à travers le mur devenu actif après la reprise. La mesure exacte de cette fenêtre appartient au prototype réseau et ne doit pas être annoncée comme résolue avant un test réel.

Une reconnexion récupère l'état courant du joueur, de son équipe et du scénario. Elle ne recharge pas le contrat depuis son début. Une déconnexion ne fait pas disparaître immédiatement un véhicule occupé par d'autres joueurs. La place peut être libérée après un délai visible, et son occupant retrouve une position autorisée au retour. Un client lent ou momentanément désynchronisé reste en resynchronisation ou en observation ; il n'allonge pas les deux secondes, n'obtient pas une protection en combat et ne provoque pas l'annulation de la partie. Seule une défaillance de l'état autoritaire du serveur empêchant de garantir un résultat commun peut entraîner une annulation explicite de la manche, plutôt qu'une distribution de récompenses contradictoires.

## 14. Matrice d'acceptation par lot de production

Les lots renvoient à [Production et validation](PRODUCTION_ET_VALIDATION.md). **T1 et T2 valident le socle piéton** ; T3 introduit un premier véhicule léger ; T4 éprouve le format 12v12, ses équipages et ses limites de déploiement ; T6 étend la flotte, notamment aux lourds. Les essais de tank ou de tripod ne bloquent donc pas la qualification du premier City 4v4.

| Lot concerné | Situation à éprouver | Résultat requis |
|---|---|---|
| T1 puis T2 en réseau | Joueur sur une passerelle absente au futur | Réception prévue dans la même cellule, sans traverser un verrou |
| T2 | Deux ennemis réclament une réception proche | Deux emplacements distincts, reprise simultanée, aucune invulnérabilité personnelle |
| T1/T2, dès l'introduction d'un explosif | Grenade à courte mèche | Mèche suspendue pendant le gel, reprise exacte, aucune grenade neuve |
| T2 | Tir reçu avant la frontière temporelle | Un seul événement de dégâts dans l'état approprié |
| T1 puis T2 | Relais capturé avant la bascule | Relais toujours capturé, progression et propriétaire inchangés |
| T1/T2, dès l'introduction d'un ravitaillement | Caisse déjà utilisée lors d'un cycle antérieur | Aucun nouveau contenu gratuit au retour de l'époque |
| T1 puis T2 | Joueur sur le plafond avec confort maximal | Même trajet et chronologie que les autres, caméra supportable |
| T2 | Perte de connexion pendant le gel | Retour à l'état courant sans duplication ni suspension collective |
| T2 puis T4 à l'effectif cible | Équipe dominée devant sa base | Au moins deux sorties utilisables et une ressource minimale pour répondre |
| T3 | Premier véhicule léger traversant une bascule | Même châssis, occupant et réserves ; sortie praticable et route homologuée |
| T4 | Plusieurs véhicules autorisés et équipages se croisent | Plafonds respectés, places cohérentes et réceptions sans chevauchement |
| T6, lors de l'introduction du tank | Tank occupé par trois joueurs à la bascule | Même véhicule, mêmes places et réserves, aucune personne éjectée |

Le socle T1/T2 est prêt à élargir son contenu lorsque ses propres cas sont observés en partie, que les joueurs identifient la prochaine époque et ses principaux accès sans explication constante, et qu'une défaite paraît liée à des décisions compréhensibles. Les cas T3, T4 et T6 deviennent des conditions de sortie de leurs lots respectifs. Des captures et journaux doivent accompagner ces observations. La présence des règles dans cette bible ne constitue pas leur validation.
