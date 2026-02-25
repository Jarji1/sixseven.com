function delayLink(event, element) {
  event.preventDefault();
  setTimeout(() => {
    window.location.href = element.href; 
  }, 500);
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("Name").value.trim();
    const lastName = document.getElementById("LastName").value.trim();
    const number = document.getElementById("Number").value.trim();
    const password = document.getElementById("Password").value.trim();
    const gmail = document.getElementById("Gmail").value.trim();

    if (!name || !lastName || !number || !password || !gmail) {
      alert("Please fill out all fields before continuing.");
      return;
    }

    // All good! Delay 1.5 seconds, then navigate to index3.html
    setTimeout(() => {
      window.location.href = "index3.html";
    }, 1500);
  });
});


