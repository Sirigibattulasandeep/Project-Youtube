const message = document.querySelector("#authMessage");

document.querySelectorAll("[data-password]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.password);
    const shouldShow = input.type === "password";
    input.type = shouldShow ? "text" : "password";
    button.textContent = shouldShow ? "Hide" : "Show";
    button.setAttribute("aria-label", `${shouldShow ? "Hide" : "Show"} password`);
  });
});

const loginForm = document.querySelector("#loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "This is a front-end demo. No account details were saved or sent.";
  });
}

const signupForm = document.querySelector("#signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const password = document.querySelector("#signupPassword").value;
    const confirmation = document.querySelector("#confirmPassword").value;
    if (password !== confirmation) {
      message.textContent = "Those passwords don’t match yet.";
      document.querySelector("#confirmPassword").focus();
      return;
    }
    message.textContent = "This is a front-end demo. No account details were saved or sent.";
  });
}

const forgotLink = document.querySelector("#forgotLink");
if (forgotLink) {
  forgotLink.addEventListener("click", (event) => {
    event.preventDefault();
    message.textContent = "Password reset will be available when account services are connected.";
  });
}
