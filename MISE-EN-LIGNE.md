# Mettre en ligne avec GitHub Pages (5 min)

1. Sur github.com : **New repository** → nom `trois-rivieres-actus` → **Public** → Create.
2. Dans le dossier du projet (terminal ou GitHub Desktop) :
   ```bash
   git init
   git add .
   git commit -m "Composant vitrine R3.12 : « À la une » Ville de Trois-Rivières"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/trois-rivieres-actus.git
   git push -u origin main
   ```
   Sans terminal : sur la page du dépôt, cliquer sur **uploading an existing file** et glisser tout le contenu du dossier (pas le dossier lui-même).
3. **Settings → Pages → Source : Deploy from a branch → main / (root) → Save.**
4. Après environ 1 minute, l'URL apparaît : `https://TON-PSEUDO.github.io/trois-rivieres-actus/`
5. Colle cette URL dans le README (ligne « Démo en ligne ») et dans la fiche portfolio.
6. Lance https://pagespeed.web.dev sur cette URL (onglet Mobile) et remplace la colonne « Après » du README par ces chiffres.
