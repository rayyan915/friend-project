

    
import { auth, createUserWithEmailAndPassword } from "./firebase.js";

// Function to register user

 let form = document.getElementById("form")
form.addEventListener("submit",(event)=>{
  event.preventDefault();  

const email = document.getElementById('email').value;
       const password = document.getElementById('password').value;


  createUserWithEmailAndPassword(auth, email.trim(), password.trim())
    .then((userCredential) => {
      const user = userCredential.user;
      console.log("User registered:", user.email);
      window.location.href = "./login/login.html";  
    })
    .catch((error) => {
      console.log("Error:", error.code, error.message);
    });
})

// ✅ Add event listener to button
