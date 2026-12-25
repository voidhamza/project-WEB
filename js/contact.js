let form = document.getElementById("contactForm");

form.onsubmit = function (event) {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let valid = true;

  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("messageError").innerHTML = "";
  document.getElementById("sent").innerHTML = "";

  if (name == "") {
    document.getElementById("nameError").innerHTML = "Please write your name.";
    valid = false;
  }

  if (email.indexOf("@") == -1) {
    document.getElementById("emailError").innerHTML = "Please write a valid email.";
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById("messageError").innerHTML = "Your message is too short.";
    valid = false;
  }

  if (valid == false) {
    event.preventDefault();
  } else {
    document.getElementById("sent").innerHTML = "Thanks " + name + ", your email app should open now.";
  }
};
