# MazeQuest Mini

Mini-jeu d'aventure et de puzzle en vue de dessus, jouable dans le navigateur — premier niveau complet.
Projet réalisé pour la tâche « Mini MazeQuest App » du cours Kodree **Ingénieur Vibe Coding** (module 4).

## Jouer

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
npx serve .
```

Déplacement : flèches, WASD/ZQSD, ou la croix directionnelle à l'écran.

## Contenu de la v1

- Labyrinthe 15 × 11 avec départ et sortie identifiés.
- **Trois énigmes** : porte verrouillée (nécessite la clé), plaque de pression qui rétracte la grille
  devant la sortie (activable au passage **ou** au clic), trois pièges qui coûtent une vie.
- **Six gemmes** à ramasser, dont deux dans des détours facultatifs.
- Personnage contrôlable case par case, collisions avec les murs, porte et grille fermées.
- Menu de démarrage, aide, HUD (gemmes, clé, vies, coups), écran de victoire, meilleur score en
  `localStorage`.

## Fichiers

| Fichier | Rôle |
|---|---|
| `PRD.md` | document des exigences : périmètre, user stories, directives UI, jalons, workflow |
| `index.html` | structure : menu, écran de jeu, écran de victoire |
| `styles.css` | thème donjon nocturne, mise en page mobile-first |
| `game.js` | carte du niveau, état, déplacements, énigmes, rendu canvas |
| `verify-level.js` | script de vérification : parcours en largeur qui prouve que la clé, la plaque, la sortie et les six gemmes sont atteignables — et que la sortie reste inaccessible tant que la plaque n'est pas activée |

## Vérification du niveau

```bash
node verify-level.js
```

Sortie attendue :

```
clé atteignable sans porte : true
plaque atteignable porte ouverte : true
sortie atteignable porte+grille ouvertes : true
sortie atteignable AVANT la plaque (doit être false) : false
gemmes atteignables : 6/6
```

## Notes de workflow

Le PRD a été écrit en premier et a servi de contrat pour la génération du code. L'implémentation a été
produite avec **Claude Code** (agent IA en terminal) : carte, état de jeu, rendu canvas, contrôles.
La conception du labyrinthe a demandé deux itérations — la première version rendait la clé et la plaque
inatteignables ; c'est le script `verify-level.js`, écrit exprès pour cela, qui l'a montré avant même
d'ouvrir le jeu. Écrire ce vérificateur en même temps que le niveau est la leçon principale de cette
tâche : sur un contenu généré, une vérification automatique coûte quelques lignes et évite de tester
un niveau injouable à la main.
