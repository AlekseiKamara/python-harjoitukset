//Tehetävä 4:
'use strict';
let target = document.querySelector("#target");

let students = [
    { nimi: "John", id: "2345768" },
    { nimi: "Paul", id: "2134657" },
    { nimi: "Jones", id: "5423679" }
];

for (let i = 0; i < students.length; i++) {
    let option = document.createElement("option");

    option.value = students[i].id;
    option.textContent = students[i].nimi;

    target.appendChild(option);
}

