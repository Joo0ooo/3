let form = document.getElementById("form");
let username = document.getElementById("username");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let message = document.getElementById("message");

function showError(input, message) {
  let formControl = input.parentElement;
  formControl.className = "form-control error";

  let span = formControl.querySelector("span");
  span.innerText = message;
};

function showSuccess(input) {
  let formControl = input.parentElement;
  formControl.className = "form-control"
}

form.addEventListener("submit", (e) => {
  let isValid = true;
  if (username.value.trim() === "") {
    showError(username, "username is required");
    isValid = false;
  } else {
    showSuccess(username)
  }

  if (email.value.trim() === "") {
    showError(email, "email is required");
    isValid = false;
  } else {
    showSuccess(email);
  }

  if (phone.value.trim() === "") {
    showError(phone, "phone is required");
    isValid = false;
  } else if (phone.value.length !== 11) {
    showError(phone, "phone must be 11");
    isValid = false;
  } else {
    showSuccess(phone);
  }

  if (message.value.trim() === "") {
    showError(message, "message is reqiured");
    isValid = false;
  } else {
    showSuccess(message);
  }

  if (isValid === false) {
    e.preventDefault();
  }
})