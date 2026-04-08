// Greeting Message
window.onload = function(){
let name = document.getElementById("studentName").innerText;
alert("Welcome, " + name + "!");
}

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e){

let name = document.getElementById("name").value.trim();
let studentClass = document.getElementById("class").value.trim();
let message = document.getElementById("message").value.trim();

if(name === "" || studentClass === "" || message === ""){
alert("Please fill all fields");
e.preventDefault();
return;
}

alert("Form submitted successfully!");
});

// Dark Mode Toggle
let toggle = document.getElementById("toggleMode");

toggle.addEventListener("click", function(){
document.body.classList.toggle("dark");
});