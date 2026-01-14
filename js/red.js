function login() {
  // Check if we're on the main page or in the pages folder
  if (window.location.pathname.includes("/pages/")) {
    window.location.href = "login.html";
  } else {
    window.location.href = "pages/login.html";
  }
}

function reg() {
  // Check if we're on the main page or in the pages folder
  if (window.location.pathname.includes("/pages/")) {
    window.location.href = "register.html";
  } else {
    window.location.href = "pages/register.html";
  }
}
