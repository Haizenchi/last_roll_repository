const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", function() {

    mainNav.classList.toggle("open");

});

const signupForm = document.querySelector("#signupForm");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const identifiant = document.querySelector("#Identifiant").value;
    const mail = document.querySelector("#Mail").value;
    const password = document.querySelector("#Password").value;
    const confirmPassword = document.querySelector("#ConfirmPassword").value;

    if (password !== confirmPassword) {
        console.log("Les mots de passe ne correspondent pas");
        return;
    }

    const user = {
        identifiant: identifiant,
        mail: mail,
        password: password
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const mailExiste = users.find(function(user) {
        return user.mail === mail;
    });

    if (mailExiste) {
        alert("Cette adresse e-mail est déjà utilisée");
        return;
    }

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    console.log("Compte créé");
    console.table(users);

});