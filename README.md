# Sombres Ressacs

Livre-jeu Aria : *Sombres Ressacs* et *Terres ardentes*.

## Installer l'application

**Android, fichier APK** : téléchargez
[sombres-ressacs.apk](https://github.com/Ratatatatak/sombre-ressac-/releases/download/android/sombres-ressacs.apk)
depuis le téléphone, ouvrez-le et autorisez l'installation depuis le navigateur si Android le demande.
L'APK est refabriqué automatiquement à chaque modification du site (onglet *Actions*).

**Android ou ordinateur, depuis Chrome / Edge** : ouvrez le site puis touchez **📲 Installer l'app**
(ou menu ⋮ → *Installer l'application*).

**iPhone / iPad** : ouvrez le site dans Safari → bouton Partager → *Sur l'écran d'accueil*.

Une fois installée, l'application fonctionne hors ligne (sauf la connexion et la sauvegarde en ligne).

## Fichiers

- `index.html` : l'application
- `manifest.webmanifest`, `sw.js`, `icones/` : installation et mode hors ligne
- `.github/workflows/android.yml`, `android-build/` : fabrication de l'APK Android
  (la clé de signature est volontairement publique : elle sert seulement à ce que chaque nouvel APK
  puisse remplacer le précédent sans désinstaller)
