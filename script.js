// User Class
class User{
    constructor(name,email,password){
        this.name = name;
        this.email = email;
        this.password = password;
    }
}

// Authentication Class
class Auth{

    static getUsers(){
        return JSON.parse(localStorage.getItem("users")) || [];
    }

    static saveUser(user){
        let users = this.getUsers();
        users.push(user);
        localStorage.setItem("users", JSON.stringify(users));
    }

    static userExists(email){
        let users = this.getUsers();
        return users.find(user => user.email === email);
    }

    static login(email,password){
        let users = this.getUsers();

        return users.find(user =>
            user.email === email &&
            user.password === password
        );
    }
}

// Switch Forms
function showLogin(){
    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
}

function showSignup(){
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("signupForm").classList.remove("hidden");
}

// Signup
function signup(){

    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    let msg = document.getElementById("signupMsg");

    msg.className = "";

    if(!name || !email || !password){
        msg.innerHTML = "All fields are required";
        msg.classList.add("error");
        return;
    }

    if(Auth.userExists(email)){
        msg.innerHTML = "User already exists";
        msg.classList.add("error");
        return;
    }

    let user = new User(name,email,password);

    Auth.saveUser(user);

    msg.innerHTML = "Account Created Successfully";
    msg.classList.add("message");

    document.getElementById("signupName").value = "";
    document.getElementById("signupEmail").value = "";
    document.getElementById("signupPassword").value = "";

    setTimeout(() => {
        showLogin();
    },1000);
}

// Login
function login(){

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let msg = document.getElementById("loginMsg");

    msg.className = "";

    let user = Auth.login(email,password);

    if(user){

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        showDashboard();

    }else{
        msg.innerHTML = "Invalid Email or Password";
        msg.classList.add("error");
    }
}

// Dashboard
function showDashboard(){

    let user = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    document.getElementById("userName").innerHTML =
        "Hello, " + user.name;
}

// Logout
function logout(){

    localStorage.removeItem("loggedInUser");

    document.getElementById("dashboard").classList.add("hidden");

    showLogin();
}

// Auto Login
window.onload = () => {

    let user = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    if(user){
        showDashboard();
    }
}