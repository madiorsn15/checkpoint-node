const nodemailer = require("nodemailer");
 
// ⚠️  CONFIGURATION : Remplacez ces valeurs par vos propres identifiants
const CONFIG = {
  email: "",        // ← Votre adresse Gmail
  password: "",    // ← Mot de passe d'application Gmail (pas votre vrai mot de passe)
  recipient: "", // ← Email du destinataire
};
 
// Créer le transporteur SMTP (ici avec Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: CONFIG.email,
    pass: CONFIG.password,
  },
});
 
// Options de l'email
const mailOptions = {
  from: CONFIG.email,
  to: CONFIG.recipient,
  subject: "Test Node.js avec Nodemailer",
  text: "Bonjour ! Cet email a été envoyé avec Node.js et Nodemailer.",
  html: "<h2>Bonjour !</h2><p>Cet email a été envoyé avec <strong>Node.js</strong> et <em>Nodemailer</em>.</p>",
};
 
// Envoyer l'email
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("Erreur lors de l'envoi :", err.message);
    return;
  }
  console.log("Email envoyé avec succès !");
  console.log("ID du message :", info.messageId);
});
 