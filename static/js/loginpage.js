// const SIGNIN_URL = "https://learn.reboot01.com/api/auth/signin";


// loginSection.innerHTML = `
//   <form id="loginForm">
//     <input id="identifier" type="text" placeholder="Username or Email" required />
//     <input id="password" type="password" placeholder="Password" required />
//     <button type="submit">Login</button>
//     <p id="errorMsg"></p>
//   </form>
// `;

// const LoginForm = document.getElementById("loginForm");
// const identifierInput = document.getElementById("identifier");
// const passwordInput = document.getElementById("password");
// const errorMsg = document.getElementById("errorMsg");

// LoginForm.addEventListener("submit", async (event) => {
//   event.preventDefault();

//   const identifier = identifierInput.value.trim();
//   const password = passwordInput.value;

//   errorMsg.textContent = "";

//   try {
//     const token = await login(identifier, password);

//     localStorage.setItem("jwt", token);
//     showHome();
//   } catch (error) {
//     errorMsg.textContent = "Invalid username or password. Please try again.";
//     console.error("Login failed:", error);
//   }
// });

// async function login(identifier, password) {
//   const credentials = `${identifier}:${password}`;
//   const encodedCredentials = btoa(credentials);

//   const response = await fetch(SIGNIN_URL, {
//     method: "POST",
//     headers: {
//       Authorization: `Basic ${encodedCredentials}`,
//     },
//   });

//   if (!response.ok) {
//     throw new Error("Login failed");
//   }

//   const token = await response.json();
//   return token;
// }

const SIGNIN_URL = "https://learn.reboot01.com/api/auth/signin";


loginSection.innerHTML = `
  <div class="auth">
    <div class="auth__card">
      <header class="auth__header">
        <span class="topbar__chrome">
          <span class="dot dot--rose"></span>
          <span class="dot dot--amber"></span>
          <span class="dot dot--teal"></span>
        </span>
        <span class="auth__title">01 // sign-in</span>
      </header>

      <form id="loginForm" class="auth__form">
        <label class="field">
          <span class="field__label">identifier</span>
          <input id="identifier" class="field__input" type="text" placeholder="username or email" required autocomplete="username" />
        </label>

        <label class="field">
          <span class="field__label">password</span>
          <input id="password" class="field__input" type="password" placeholder="••••••••" required autocomplete="current-password" />
        </label>

        <button type="submit" class="btn btn--primary">authenticate<span class="cursor">_</span></button>
        <p id="errorMsg" class="auth__error"></p>
      </form>
    </div>
  </div>
`;

const LoginForm = document.getElementById("loginForm");
const identifierInput = document.getElementById("identifier");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("errorMsg");

LoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const identifier = identifierInput.value.trim();
  const password = passwordInput.value;

  errorMsg.textContent = "";

  try {
    const token = await login(identifier, password);

    localStorage.setItem("jwt", token);
    showHome();
  } catch (error) {
    errorMsg.textContent = "Invalid username or password. Please try again.";
    console.error("Login failed:", error);
  }
});

async function login(identifier, password) {
  const credentials = `${identifier}:${password}`;
  const encodedCredentials = btoa(credentials);

  const response = await fetch(SIGNIN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${encodedCredentials}`,
    },
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const token = await response.json();
  return token;
}