# WCAG 2.2 · 2.5.8 · Edikka

[Essayer le labo sur l’espacement des cibles](https://www.edikka.com/bibliotheque/espacement-des-cibles-wcag#experiment) · [Try the target spacing lab](https://www.edikka.com/en/library/wcag-target-spacing#experiment)

[Dossier de preuves FR](https://edikkaweb.github.io/wcag-target-spacing/) · [Evidence in English](https://edikkaweb.github.io/wcag-target-spacing/index-en.html)

[108 contrôles supplémentaires sur six configurations / 108 additional checks across six layouts](spacing-shapes-20261218.zip)

18 décembre 2026 · [162 rapports et script de reproduction](spacing-20261218.zip) · [162 observations](spacing-20261218.csv)

18 December 2026 · [162 reports and replay script](spacing-20261218.zip) · [162 observations](spacing-20261218.csv)

## Français

Les pages de preuves reprennent le banc Edikka v0.1.3 du 2 décembre 2026, distribué dans le kit v0.1.5. Ajouts du 18 décembre 2026 par Edikka / Bertrand Morel : extraction des 108 résultats, moteur géométrique et tests. La règle cible est contrôlée pour les deux boutons. Chaque ligne du CSV du 2 décembre pointe vers un fichier du kit. Les autres exceptions et les autres voisins restent à examiner.

1. Vérifier les fichiers avec `shasum -a 256 -c SHA256SUMS`.
2. Relancer les seuils avec Node 22 et `node test.mjs` sans dépendance.
3. Décompresser le ZIP. Suivre `comparison/README.txt` pour une nouvelle série. Garder les nouvelles mesures séparées et indiquer les versions des navigateurs.

## English

The evidence pages draw on Edikka bench v0.1.3 from 2 December 2026, distributed in kit v0.1.5. Edikka / Bertrand Morel added the 108-result extract, geometry engine and tests on 18 December 2026. Each row in the 2 December CSV traces both buttons to one report in the kit. Other exceptions and neighbours still need checking.

1. Verify files with `shasum -a 256 -c SHA256SUMS`.
2. Run `node test.mjs` on Node 22 without dependencies.
3. Unzip the kit and follow `comparison/README.txt` to rerun the scanners. Keep the new results separate and record browser versions.

[Licences](LICENCES.txt) · [W3C 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)
