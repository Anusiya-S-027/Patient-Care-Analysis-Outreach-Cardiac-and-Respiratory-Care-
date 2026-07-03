function signup(){

let name=document.getElementById("name").value;

let username=document.getElementById("username").value;

let password=document.getElementById("password").value;

if(name=="" || username=="" || password=="")
{
    alert("Please fill all fields");
    return;
}

let user={

name:name,

username:username,

password:password

};

localStorage.setItem(username,JSON.stringify(user));

alert("Account Created Successfully");

window.location="signin.html";

}