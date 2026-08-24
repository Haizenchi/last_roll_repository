const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", function() {

    mainNav.classList.toggle("open");

});

const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Récupération des valeurs saisies
    const identifiant = document.querySelector("#Identifiant").value;
    const password = document.querySelector("#Password").value;

    // Récupération des comptes enregistrés
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Recherche d'un compte correspondant
    const userFound = users.find(function(user) {
        return user.identifiant === identifiant && user.password === password;
    });

    // Vérification
    if (userFound) {
        alert("Connexion réussie !");
    } else {
        alert("Identifiant ou mot de passe incorrect.");
    }

});
