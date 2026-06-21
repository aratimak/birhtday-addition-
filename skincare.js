window.onload = function(){

document.getElementById("productsPage").style.display = "none";

};

function login(){

let username =
document.getElementById("username").value;

let password =
document.getElementById("password").value;

if(username === "admin" &&
password === "skincare123"){

document.getElementById("loginPage").style.display = "none";

document.getElementById("productsPage").style.display = "block";

}else{

document.getElementById("error").innerHTML =
"❌ Username or Password is Incorrect";

}

}