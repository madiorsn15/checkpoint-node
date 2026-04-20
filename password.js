const generator = require("generate-password");
 
function generatePassword() {
  const password = generator.generate({
    length: 16,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true, // Au moins un caractère de chaque type
  });
 
  console.log("Mot de passe généré :", password);
  return password;
}
 
// Générer 3 exemples de mots de passe
generatePassword();
generatePassword();
generatePassword();