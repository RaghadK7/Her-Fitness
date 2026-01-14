function check() {
    var user = document.getElementById("email").value;
    var pass = document.getElementById("password").value;
  
    if (user.match("Raghad") && pass.match("1717")) {
      alert("Hello");
      window.location.href = "../index.html";
    } else {
      alert("Error");
    }
  
    
    event.preventDefault();
  }