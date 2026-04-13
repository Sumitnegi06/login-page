
  document.addEventListener("DOMContentLoaded", function () {
    console.log("Login page opened");   // impression
  });

  // Login function
  function login() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username == "" || password == "") {
      alert("Please fill all fields");
    } else {
      alert("Login successful");
    }
  }
