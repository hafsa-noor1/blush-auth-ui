let container = document.getElementById("container");

let signUp = document.getElementById("signUp");
let signIn = document.getElementById("signIn");


signUp.addEventListener("click", function() {
    container.classList.add("active");
});

signIn.addEventListener("click", function() {
    container.classList.remove("active");
});

/* PASSWORD SHOW / HIDE */

let loginEye = document.getElementById("loginEye");
let loginPassword = document.getElementById("loginPassword");

loginEye.addEventListener("click", function() {

    if (loginPassword.type === "password") {
        loginPassword.type = "text";
        loginEye.classList.remove("fa-eye");
        loginEye.classList.add("fa-eye-slash");
    }

    else {
        loginPassword.type = "password";
        loginEye.classList.remove("fa-eye-slash");
        loginEye.classList.add("fa-eye");
    }

});

let signupEye = document.getElementById("signupEye");
let signupPassword = document.getElementById("signupPassword");

signupEye.addEventListener("click", function() {

    if (signupPassword.type === "password") {
        signupPassword.type = "text";
        signupEye.classList.remove("fa-eye");
        signupEye.classList.add("fa-eye-slash");
    }

    else {
        signupPassword.type = "password";
        signupEye.classList.remove("fa-eye-slash");
        signupEye.classList.add("fa-eye");
    }

});