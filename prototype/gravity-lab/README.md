# TEMPO — Gravity Lab 3.1

Prototype WebGL autonome, compatible avec les règles JavaScript historiques. Depuis la racine du dépôt :

```sh
python -m http.server 8000
```

Ouvrir http://localhost:8000/prototype/gravity-lab/. Three.js 0.170.0 est chargé depuis jsDelivr ; une connexion est requise. L'ancien prototype raycasting reste dans `prototype/lab/`.

## Contrôles et mission
- ZQSD / WASD : déplacements locaux ; souris ou flèches : visée ; Shift : sprint ; Espace : saut.
- 1–3 : passé, présent, futur. Les volumes actifs sont vérifiés avant changement.
- Approcher un rail lumineux à une jonction et appuyer sur G. Les six faces sont accessibles. Les bottes se réorientent progressivement en 0,48 s, sans foncer à travers la pièce.
- E : interagir, R : réinitialiser.
- Réparer le relais au passé (près du départ). Au futur, rejoindre l'archive du mur est, puis Aster au plafond. Récupérer les deux preuves, capturer avec E, revenir au sol et extraire au futur. Le prisonnier est ancré dans son époque.

La simulation utilise un pas fixe 120 Hz, une enveloppe AABB conservatrice du corps orienté (pas un moteur de capsules exact), balayage par sous-pas, vérification des poses intermédiaires et contrôle de la vitesse locale. Le rendu et les volumes de collision principaux sont issus des mêmes données. Les petits terminaux et éléments de décoration ne sont pas solides. L'escorte est une représentation attachée au joueur, pas une IA autonome, et la capture est une interaction scénarisée, pas un combat.

## Validation
```sh
node --test prototype/temporal/*.test.mjs
```

Test graphique reproductible, facultatif (Python + Playwright/Chromium, WebGL) :
```sh
pip install playwright
playwright install chromium
# serveur statique lancé au préalable
python prototype/gravity-lab/smoke.py
```

Le script accepte TEMPO_URL, TEMPO_CHROMIUM, TEMPO_THREE_PATH (module exact Three.js 0.170.0 pour un test local hors CDN) et TEMPO_SCREENSHOT. Il vérifie une mission complète avec les entrées clavier. Ne remplace pas les essais souris, manette, confort visuel ou performance GPU native.

## Limites
Greybox industriel procédural, pas de modèles, de textures photoréalistes, de combat FPS ni de serveur multijoueur. ChronoWave reste le socle logique antérieur. Production AAA native à développer séparément.
