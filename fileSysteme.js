const fs = require("fs");
 
// Étape 1 : Créer welcome.txt avec "Hello Node"
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) {
    console.error("Erreur lors de la création du fichier :", err);
    return;
  }
  console.log("Fichier welcome.txt créé avec succès !");
 
  // Étape 2 : Lire et afficher le contenu du fichier
  fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) {
      console.error("Erreur lors de la lecture du fichier :", err);
      return;
    }
    console.log("Contenu de welcome.txt :", data);
  });
});