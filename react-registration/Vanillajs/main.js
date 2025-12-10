const appDiv = document.getElementById("app");
appDiv.innerHTML = `
  <h1>Регистрация</h1>
  <form id="registration-form">
    <div>
      <label for="email">Email:</label>
      <input type="email" id="email" required>
      <span class="error" id="email-error"></span>
    </div>
    <div>
      <label for="password">Пароль:</label>
      <input type="password" id="password" required>
      <span class="error" id="password-error"></span>
    </div>
    <div>
      <label for="confirm-password">Повторите пароль:</label>
      <input type="password" id="confirm-password" required>
      <span class="error" id="confirm-password-error"></span>
    </div>
    <button type="submit" id="register-button">Зарегистрироваться</button>
  </form>
`;

const form = document.getElementById("registration-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const registerButton = document.getElementById("register-button");

let isFormValid = false;

function validateForm() {
	const email = emailInput.value;
	const password = passwordInput.value;
	const confirmPassword = confirmPasswordInput.value;

	let valid = true;

 
	const emailError = document.getElementById("email-error");
	if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
		emailError.textContent = "Некорректный email";
		valid = false;
	} else {
		emailError.textContent = "";
	}


	const passwordError = document.getElementById("password-error");
	if (password.length < 6) {
		passwordError.textContent = "Пароль должен быть не менее 6 символов";
		valid = false;
	} else {
		passwordError.textContent = "";
	}


	const confirmPasswordError = document.getElementById(
		"confirm-password-error",
	);
	if (password !== confirmPassword) {
		confirmPasswordError.textContent = "Пароли не совпадают";
		valid = false;
	} else {
		confirmPasswordError.textContent = "";
	}

	isFormValid = valid;


	registerButton.disabled = !isFormValid;
}

form.addEventListener("input", validateForm);

form.addEventListener("submit", (event) => {
	event.preventDefault();
	if (isFormValid) {
		console.log({
			email: emailInput.value,
			password: passwordInput.value,
		});
		confirmPasswordInput.blur();
		registerButton.focus();
	}
});
