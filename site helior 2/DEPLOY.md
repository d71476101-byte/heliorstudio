# Guide de Déploiement GitHub Pages (HELIOR)

Pour que votre site s'affiche parfaitement sur GitHub sans photos brisées, suivez ces étapes avec attention.

## 1. Pourquoi c'était brisé ?
*   **Les Espaces** : Les noms de fichiers avec des espaces (ex: `photo 1.jpg`) ne passent pas bien sur le web. J'ai tout renommé pour utiliser des tirets (ex: `photo-1.jpg`).
*   **La Casse** : GitHub fait la différence entre `Image.jpg` et `image.jpg`. J'ai tout passé en minuscule.
*   **Les Chemins** : J'ai mis à jour tous les liens dans `app.js` et `styles.css`.

## 2. Comment poster votre site maintenant

### Option A : Utiliser GitHub Desktop (Recommandé)
1. Ouvrez **GitHub Desktop**.
2. Sélectionnez votre dépôt (repository).
3. Vous verrez tous les changements (les fichiers renommés et les dossiers "brand-identity", etc.).
4. Dans le champ "Summary", tapez `Fix image paths for github pages`.
5. Cliquez sur **Commit to main**.
6. Cliquez sur **Push origin** en haut.

### Option B : Utiliser la ligne de commande (Git Bash / Terminal)
Tapez ces commandes dans le dossier de votre projet :
```bash
git add .
git commit -m "Fix image paths and standardize filenames"
git push origin main
```

## 3. Activer le site sur GitHub
1. Allez sur votre dépôt sur GitHub.com.
2. Cliquez sur **Settings** (Paramètres).
3. Dans la barre latérale gauche, cliquez sur **Pages**.
4. Sous "Build and deployment" > "Branch", assurez-vous que `main` (ou `master`) est sélectionné et cliquez sur **Save**.
5. Attendez 2 minutes, puis cliquez sur le lien fourni par GitHub.

## 4. Astuces pour le futur
*   **Pas d'espaces** dans les noms de fichiers. Utilisez des tirets `-`.
*   **Toujours en minuscules**.
*   **Formats simples** : Utilisez `.jpg` ou `.png`. Évitez les extensions doubles (comme `.jpg.jpg`).

---
*Votre site est maintenant prêt et optimisé pour le web !*
