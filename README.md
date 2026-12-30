# TempoBountyHunter

## Le projet NoName prend son nom de dépôt

**TempoBountyHunter est le dépôt du jeu historiquement appelé NoName.** Cette correspondance a été confirmée par le créateur le 13 décembre 2026.

FPS de science-fiction : les humains du futur affrontent une civilisation extraterrestre capable de superposer plusieurs époques d'un même lieu. La ville change autour des combattants ; des parcours de gravité permettent d'attaquer depuis les murs et les plafonds. Le joueur devient un chasseur d'anomalies au service de son équipe, à pied ou dans des véhicules aux rôles complémentaires.

### Lire la conception

- [Bible générale du jeu](docs/BIBLE_JEU.md) : vision, univers, expérience, progression et direction de production.
- [Temps, gravité et combat](docs/conception/TEMPS_GRAVITE_COMBAT.md) : règles détaillées, collisions, transitions et contre-jeu.
- [Modes, cartes et missions](docs/conception/MODES_CARTES_MISSIONS.md) : City, Mothership, objectifs, contrats et extensions.
- [Factions, arsenal et véhicules](docs/conception/FACTIONS_ARSENAL_VEHICULES.md) : personnages jouables, équipements et catalogue de véhicules.
- [Production et validation](docs/conception/PRODUCTION_ET_VALIDATION.md) : première version jouable, architecture proposée, risques et critères de passage.
- [Origine et décisions](docs/SOURCES_ET_DECISIONS.md) : idées de 2012, précision du créateur et conception développée en 2026.
- [Texte historique NoName](docs/sources/NoName_GDD_2012.txt) : transcription conservée du document d'origine.

### État du dépôt

La version documentaire **1.0 du 13 décembre 2026** définit le jeu à construire. Les valeurs d'équilibrage sont des points de départ à tester. Ce dépôt ne contient pas encore de build jouable vérifié ; les objectifs de production ne constituent pas une annonce de fonctionnalités implémentées.

La première réalisation vise **City en 4 contre 4, avec deux époques et un parcours de gravité complet**. Le jeu complet vise des affrontements **12 contre 12**, trois époques, les cartes City et Mothership et un arsenal déployé par étapes.

## Extension TEMPO V2 — 29 décembre 2026

- [Vision et lore](docs/conception/EXTENSION_CHASSE_TEMPO_V2.md)
- [Systèmes temporels et gravitationnels](docs/conception/CHRONOSHIFT_GRAVISHIFT_CHRONOWAVE_V2.md)
- [Campagne 24 chapitres](docs/conception/CAMPAGNE_24_CHAPITRES_V2.md)
- [Atlas 30 cartes](docs/conception/ATLAS_30_CARTES_V2.md)
- [Catalogue 100 contrats](docs/conception/CATALOGUE_100_CONTRATS_V2.md)

Extension documentaire : la vision solo/co-op complète le FPS historique, sans remplacer ses règles compétitives. Les catalogues sont des ébauches, pas des niveaux jouables.

- [Vertical slice The Falling Tower](docs/conception/VERTICAL_SLICE_FALLING_TOWER.md)
- [Arsenal pilote V2](docs/conception/ARSENAL_PILOTE_V2.md)

- [IA, Nemesis et criminalité](docs/conception/IA_NEMESIS_CRIMINALITE_V2.md)
- [Boss et bestiaire](docs/conception/BOSS_BESTIAIRE_V2.md)
- [Direction artistique, UI et audio](docs/conception/DA_UI_AUDIO_V2.md)

## Prototypes jouables et validation

- [Gravity Lab 3.1](prototype/gravity-lab/README.md) : preuve de concept WebGL, trois époques, six faces gravitationnelles et boucle de chasse simplifiée.
- [Laboratoire raycasting historique](prototype/lab/index.html) : prototype graphique intermédiaire conservé.
- [Règles et tests](prototype/temporal/README_INTEGRATION.md) : `node --test prototype/temporal/*.test.mjs`.

Le laboratoire 3D est une preuve de concept web, non une version AAA complète. Il ne valide pas encore le jeu multijoueur, les combats ou la performance native.
