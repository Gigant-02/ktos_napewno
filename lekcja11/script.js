let form = document.getElementById("content-form");
let result = document.getElementById("result");

form.addEventListener("submit", function(event){
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("wiadomosc").value;
    result.textContent = "Dziękujemy " + name + " za wysłanie wiadomości. " + "twój email: " + email + "wiadomość: " + message;
})