//Tehetävä 10:
'use strict';
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let firstName = document.querySelector('input[name="firstname"]').value;
    let lastName = document.querySelector('input[name="lastname"]').value;

    document.querySelector("#target").innerHTML =
        "Nimesi on " + firstName + " " + lastName;
});