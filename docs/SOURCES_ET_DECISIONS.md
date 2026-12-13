# TempoBountyHunter — Sources et décisions

**État : 13 décembre 2026.** Ce document distingue le concept retrouvé, la précision du créateur et la conception nouvelle. Les formulations du jeu peuvent évoluer ; la provenance doit rester compréhensible.

## 1. Sources primaires du projet

| Référence | Ce qu'elle établit | Limite |
| --- | --- | --- |
| [NoName GDD — document d'origine](https://docs.google.com/document/d/10yOuroExoPvkw_0q1CpF1q2UsQ8mEZnXNg_FRDOMLpw/edit) | Concept multijoueur, époques, murs/plafonds, deux camps, City, Mothership et véhicules | Les rubriques armes, progression, moteur et valeurs sont incomplètes |
| [Transcription historique](sources/NoName_GDD_2012.txt) | Texte récupéré et conservé avec sa formulation | Les illustrations liées ne sont pas des assets disponibles dans le dépôt |
| Instruction du créateur, conversation du 13 décembre 2026 | « Tempobountuhunter et le dépôt du jeux no name » ; demande de développer les jeux et leurs bibles à fond | Le nom exact du dépôt a été vérifié sur GitHub : TempoBountyHunter |
| [État initial du dépôt](https://github.com/darknigthmare/TempoBountyHunter/tree/7f5090f1c70105b114d70199d6016ca13135b97b) | README de titre et branche main avant la présente conception | Aucun prototype jouable n'est attesté à ce point |

Le document Google a été créé le 6 février 2012 et modifié le 10 février 2012 ; son texte et les révisions 189, 2059 et 2230 ont été consultés lors de la récupération. Le travail comportait plusieurs participants. La source est celle du projet ; elle ne sert pas à attribuer chaque phrase à une personne précise. Les coordonnées personnelles ou métadonnées des participants ne sont pas nécessaires au présent dépôt.

## 2. Décisions fondatrices

| Identifiant | Décision | Origine et statut |
| --- | --- | --- |
| OR-01 | Affrontement multijoueur humains du futur / aliens du temps | GDD 2012, conservé |
| OR-02 | Passé, présent et futur | GDD 2012 ; règles exactes développées en 2026 |
| OR-03 | Murs et plafonds utilisables | GDD 2012 ; parcours compatibles et confort précisés en 2026 |
| OR-04 | City et son dispositif, Mothership et son sabotage | GDD 2012, objectifs conservés |
| OR-05 | Sept véhicules humains et deux aliens | GDD 2012, caractéristiques distinctives conservées |
| ID-01 | NoName correspond à TempoBountyHunter | Confirmation directe du créateur, 13 décembre 2026 |
| D-01 | FPS PC, clavier/souris et manette | Direction de conception 2026 ; plateforme originale non fixée |
| D-02 | Prototype 4v4, cible complète 12v12 | Cibles à tester ; aucun résultat de charge annoncé |
| D-03 | Cycle global de 90 s, alerte de 12 s incluse, transition commune de 2 s | Réglages initiaux de conception, à valider en jeu |
| D-04 | Changement d'époque sans remise à neuf des joueurs ou véhicules | Invariant de conception pour l'équité |
| D-05 | Quatre fonctions par faction | Développement 2026 ; noms et capacités nouveaux |
| D-06 | Vesper, Corps de Rémanence, Concordat des Aïons, Matrice d'Éclipse | Noms et éléments d'univers nouveaux, modifiables |
| D-07 | Primes compatibles avec l'objectif d'équipe, coop ultérieure | Développement du nom actuel ; ne remplace pas le concept multijoueur historique |
| D-08 | Progression horizontale, contre-mesures de base accessibles | Choix de conception 2026 |
| D-09 | Architecture Unreal proposée | Choix technique à qualifier ; le GDD n'imposait pas de moteur |
| D-10 | Deux cartes prioritaires et quatre pistes d'extension | Périmètre étagé ; pas d'annonce de six cartes au premier prototype |

## 3. Détails historiques à ne pas perdre

Le véhicule humain à chenilles possède quatre postes, dont deux de défense et un de tourelle. Le spider possède huit pattes et deux places. L'exosquelette est individuel. La moto transforme son mode d'appui entre pattes et grande roue. L'hélicoptère est monoplace, fragile aux armes lourdes ; la mention historique d'une réserve de 500 munitions est conservée comme référence de départ. Le tank possède deux canons, quatre chenilles pivotantes et trois occupants, avec faiblesse du train de roulement. Le tripod alien est grand et utilise des rayons énergétiques.

Ces propriétés justifient des mécaniques, des silhouettes et des animations différentes. Une simplification de prototype est possible si elle est indiquée ; elle ne doit pas effacer silencieusement le concept de la version cible.

## 4. Référence technique utilisée

[Epic — Networking Overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine), consultée le 13 décembre 2026, sert de référence aux principes client-serveur et d'autorité de la simulation. Les modules, messages et critères proposés dans le plan de production appartiennent au design de TempoBountyHunter et restent à implémenter.

## 5. Lecture des statuts

- **Historique** : contenu attesté dans le GDD de 2012.
- **Confirmé par le créateur** : association de dépôt et demande actuelle.
- **Conception 2026** : règle développée pour rendre le jeu complet et cohérent.
- **Cible à tester** : nombre, durée ou performance sans mesure de jeu à ce jour.
- **Extension** : contenu prévu après validation du cœur ; pas une fonctionnalité livrée.

La version 1.0 est une base de conception exploitable. Les documents ne prétendent pas démontrer une qualité visuelle, une compatibilité matérielle ou une stabilité réseau qui n'auraient pas été observées.
