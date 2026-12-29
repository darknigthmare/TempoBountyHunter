# Vertical slice — contrat The Falling Tower
Statut : spécification de production, non implémentée.
## Objectif
Prouver que la combinaison chasse, temps et gravité fonctionne dans une mission FPS de 20 minutes. Tour de 180 étages en fiction, seuls six étages représentatifs sont jouables au prototype.
## Séquence
1. Briefing Meridian : mandat vivant, signature de la cible, trois photos contradictoires.
2. Insertion au présent, étage 40 : réception, sécurité, témoin. Scanner révèle une trace au passé.
3. Passé : réception intacte, ascenseur opérationnel. Identifier le badge de la cible sans alerter les civils.
4. Présent : ascenseur bloqué. Traverser une gaine via rail gravitationnel, combattre deux gardes.
5. Futur : tour inclinée contre un bâtiment voisin. Franchir une brèche avec grappin. Repérer le double.
6. Étage 90 : comparer badge, ancrage et témoignage; le mauvais double possède ADN identique mais signature différente.
7. Poursuite : la cible alterne entre deux états sur un calendrier annoncé; le joueur anticipe à un carrefour.
8. Capture : neutralisation non létale, menottes d'ancrage, escorte vers balise stable. Si la cible meurt, contrat dégradé et preuve à récupérer.
## États et causalité
Réception : passé ouverte / présent barricadée / futur brèche. Gaine : passé ascenseur / présent câble rompu / futur rail latéral. Salle serveur : passé alimentation active / présent panne / futur archive autonome. Action optionnelle au passé : ouvrir disjoncteur de secours, rend le terminal futur accessible. Route de secours toujours disponible.
## Contrat technique
Identifiants stables de secteurs et surfaces, état par époque, pose locale et normale de gravité, capsule de collision, ancrage de cible. Précharger les trois états. Bascule refusée si volume occupé; conserver ressources et vitesse locale. IA de poursuite via graphe de liens temporels et gravitationnels. Sauvegarde aux points stables uniquement.
## Critères d'acceptation
- 30 bascules consécutives sans traverser un obstacle ni dupliquer un objet.
- Parcours sol/mur/plafond aller-retour, caméra et corps cohérents.
- Cible identifiable sans marqueur omniscient; mauvaise capture possible et expliquée.
- Mission terminable après chaque choix causal, avec route alternative.
- Rechargement conserve époque, preuve, état de cible et événement causal.
- Mesurer temps de frame, mémoire, hitch et confort caméra; aucune cible de performance déclarée atteinte.
## Direction artistique
Passé : verre propre, signalétique, lumière naturelle. Présent : poussière, éclairage de secours, structures endommagées. Futur : oxydation, végétation, inclinaison structurelle. Même noyau architectural, silhouettes distinctes, audio par époque. HUD visière et écran d'arme, aucun menu web dans la scène.
