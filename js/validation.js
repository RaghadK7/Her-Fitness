//registration form validate

function validateForm() {
    
    var email = document.getElementById("email").value;
    if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    var age = document.getElementById("age").value;
    if (age < 18 || age > 45) {
        alert("Please enter a valid age between 18 and 45");
        return false;
    }

    var mobile = document.getElementById("mobile").value;
    if (!/^[0-9]+$/.test(mobile)) {
        alert("Please enter a valid mobile number containing only numbers.");
        return false;
    }

    
    alert("Registration successful!");
    window.location.href = "index.html";
    return true;
}

function validateEmail(email) {
    
    var emailRegex = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    return emailRegex.test(email);
}