# PRD — MazeQuest Mini

*Laurent Boetzle — 18 août 2026 — Kodree, « Ingénieur Vibe Coding », module 4, tâche « Mini MazeQuest App »*

## 1. Vue d'ensemble

**MazeQuest Mini** est un mini-jeu d'aventure et de puzzle en vue de dessus, jouable dans le
navigateur, sans installation ni compte. Le joueur guide un explorateur à travers un labyrinthe,
ramasse des gemmes, résout trois énigmes simples et rejoint la sortie.

L'objectif de cette v1 est un **premier niveau jouable de bout en bout** : menu de démarrage,
déplacement fluide, collisions, objets interactifs, condition de victoire et écran de fin.

**Public visé** : joueur occasionnel, sur ordinateur ou sur téléphone, qui doit comprendre le jeu en
dix secondes sans tutoriel.

## 2. Fonctionnalités clés (v1)

1. **Niveau labyrinthe** — grille 15 × 11 avec une entrée et une sortie clairement identifiées.
2. **Trois énigmes / obstacles**
   - **Porte verrouillée** : ne s'ouvre qu'avec la clé, posée dans une impasse gardée par un piège.
   - **Interrupteur et grille** : marcher sur la plaque de pression rétracte la grille qui bloque le
     couloir menant à la sortie ; l'interrupteur est aussi cliquable à la souris.
   - **Pièges** : trois tuiles piégées coûtent une vie ; à zéro vie, le niveau redémarre.
3. **Objets à collectionner** — six gemmes réparties dans le labyrinthe, dont deux dans des détours
   facultatifs, pour récompenser l'exploration. Le score final dépend du nombre de gemmes.
4. **Personnage contrôlable** — déplacement case par case haut / bas / gauche / droite au clavier
   (flèches ou WASD), plus une croix directionnelle cliquable pour le tactile.
5. **Interface cliquable** — menu de démarrage (Jouer, Comment jouer), HUD de niveau (gemmes, clé,
   vies, coups joués), bouton Recommencer, écran de victoire avec récapitulatif.

## 3. User stories

- En tant que joueur, je veux commencer une partie en un clic depuis le menu afin de jouer tout de suite.
- En tant que joueur, je veux voir immédiatement ce que je possède (clé, gemmes, vies) afin de savoir
  ce qu'il me reste à faire.
- En tant que joueur sur téléphone, je veux des boutons directionnels à l'écran afin de jouer sans clavier.
- En tant que joueur curieux, je veux que les détours contiennent des gemmes afin d'être récompensé
  quand j'explore au lieu d'aller droit à la sortie.

## 4. Directives d'interface

- **Ambiance** : donjon nocturne, fond bleu nuit, murs ardoise, sol légèrement plus clair, accents
  ambre pour les objets et vert menthe pour la sortie.
- **Rendu** : grille en `<canvas>`, tuiles carrées, personnage rond avec un liseré clair pour rester
  lisible sur toutes les tuiles.
- **Mise en page** : une seule colonne centrée — titre, HUD, canvas, croix directionnelle ; tout tient
  dans un écran de téléphone sans défilement.
- **Retour visuel** : la case active clignote brièvement lors d'un ramassage, la porte change de teinte
  quand elle s'ouvre, un message court s'affiche sous le HUD à chaque événement.
- **Accessibilité** : contrastes élevés, boutons de 44 px minimum, tout le jeu reste jouable au clavier.

## 5. Jalons

**MVP (cette version)** : niveau 1 complet, trois énigmes, gemmes, vies, menu, HUD, victoire, rejouer,
sauvegarde du meilleur score en `localStorage`.

**v1.1** : deuxième et troisième niveaux, minuteur, animation de déplacement, effets sonores.

**v2** : éditeur de niveaux, partage d'un niveau par lien, ennemis mobiles, classement local.

## 6. Workflow et outils

- **PRD et conception** : rédigés d'abord, ils servent de contrat pour la génération de code.
- **Génération et implémentation** : Claude Code (agent IA en terminal) — l'ensemble du code de la v1
  a été produit puis relu à partir de ce PRD.
- **Maquette de référence** : la mise en page a été fixée dans le PRD (section 4) et sert de maquette
  textuelle ; le rendu réel est vérifié dans le navigateur.
- **Contrôle de version** : dépôt GitHub, un commit par étape.
- **Test** : parcours manuel du niveau (chemin direct, chemin avec détours, mort par piège, victoire).
