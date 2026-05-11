function validateForm() {
let name=document.getElementById("name").value;
let Course=document.getElementById("Course").value;
let email=document.getElementById("email").value;
let Age=document.getElementById("Age").value;
let password = document.getElementById("password").value;
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name=== ""){
    alert("Student name required");
    return false;
}
if(Course==="") {
    alert("Course required");
    return false;
}
if(!emailPattern.test(email)) {
    alert("Enter correct email format");
    return false;
}
if(Age<18) {
    alert("Age must be 18 and above");
    return false;
}
if(password==="") {
    alert("Password required");
    return false;
}
if(password.length<6) {
    alert("Password must be at least 6 characters long"); 
    return false;
}
alert("Registration successfull");
}
let colors = ["#1e1d55", "#589ebe", "#444444", "#011401", "#8f1e7c", "#09005e", "#babbab", ];

let index = 0;

document.getElementById("themeBtn").addEventListener("click", function(){

    index++;

    if(index >= colors.length){
        index = 0;
    }

    document.body.style.backgroundColor = colors[index];

});