// OBS: detta är MEDVETET osäkert startexempel för övningen.

const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginStatus = document.querySelector("#loginStatus");
const welcomeText = document.querySelector("#welcomeText");

const commentInput = document.querySelector("#commentInput");
const commentOutput = document.querySelector("#commentOutput");

// Hämtar ev. namn från URL: ?name=<NAME>
const params = new URLSearchParams(location.search);
const nameParam = params.get("name");
if (nameParam) {
  welcomeText.textContent = "Välkommen " + nameParam + "!";
}

// Fake-inloggning
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = usernameInput.value;
  const password = passwordInput.value;

  if (!username.trim() || !password.trim()) {
    loginStatus.textContent = "Fyll i användarnamn och lösenord";
    return;
  }

  // Fake "API-anrop"
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (password === "password123") {
    const fakeToken = "FAKE_JWT_TOKEN_123";

    // riktiga system använder HttpOnly-cookies för bättre skydd mot XSS
    sessionStorage.setItem("jwt", fakeToken);

    console.log("Inloggning lyckades");

    loginStatus.textContent = "Inloggning lyckades!";
    loginStatus.style.color = "green";

    welcomeText.textContent = `Välkommen ${username}!`;
  } else {
    loginStatus.textContent =
      "Inloggningen misslyckades. Fel användarnamn eller lösenord.";
    loginStatus.style.color = "red";
  }
});

document.querySelector("#saveCommentBtn").addEventListener("click", () => {
  const text = commentInput.value;

  commentOutput.textContent = text;
});

document.querySelector("#deleteAccountBtn").addEventListener("click", () => {
  const confirm = confirm(
    "Är du säkert på att du vill ta bort kontot permanent?"
  );
  alert("Ditt konto har tagits bort permanent!");
});
