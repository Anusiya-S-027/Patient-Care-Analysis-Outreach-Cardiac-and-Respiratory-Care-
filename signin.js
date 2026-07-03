function login(){

let username=document.getElementById("username").value;

let password=document.getElementById("password").value;

let data=localStorage.getItem(username);

if(data==null){

document.getElementById("message").innerHTML="User Not Found";

return;

}

let user=JSON.parse(data);

if(user.password==password){

alert("Login Successful");

window.location="dashboard.html";

}
else{

document.getElementById("message").innerHTML="Wrong Password";

}

}