let name = prompt("Enter Your Name:");

alert("Hello " + name);


let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuvwxyz";
let number = "0123456789";
let special = "!@#$%^&*()";

let all = upper + lower + number + special;

let password = "";

for (let i = 0; i < 6; i++) {
    let randomIndex = Math.floor(Math.random() * all.length);
    password += all[randomIndex];
}


console.log("Your Generated Password is: " + password);
alert("Your Generated Password is: " + password);