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
  //innerHTML med data från URL > XSS-risk
  //använden kan skriva HTML/js i url och få sidan att köra det
  //Princip: Validera input
  welcomeText.textContent = "Välkommen " + nameParam + "!";
}

// Fake-inloggning
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  //ingen validering alls, all text/kod accepteras. T.ex till innerHTML
  //Princip: validera input
  const username = usernameInput.value;
  const password = passwordInput.value;

  //lösenord och användarnamn sparas i localStorage
  //All js / xss kan läsa det, läcker lösenord
  //Princip: skydda data
  localStorage.setItem("lastLoginUser", username);
  localStorage.setItem("lastLoginPassword", password);

  // Fake "API-anrop"
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (password === "password123") {
    const fakeToken = "FAKE_JWT_TOKEN_123";

    //token sparas i localstorage
    //tokens kan stjälas om sidan har XSS
    //Princip: skydda data
    localStorage.setItem("jwt", fakeToken);

    //skriver ut token och username i consolen
    console.log("Inloggad med token:", fakeToken, "för användare:", username);

    loginStatus.textContent = "Inloggning lyckades!";

    //innerHTML > hämtar data från användarens Username
    //kan skriva html/js i username some körts direkt
    welcomeText.textContent = `Välkommen ${username}!`;
  } else {
    //skriver ut lösenord och användarnamn på direkt på sidan
    /*   loginStatus.textContent =
      "Fel: lösenordet '" +
      password +
      "' stämmer inte för användare '" +
      username +
      "'"; */

    loginStatus.textContent =
      "Inloggningen misslyckades. Fel användarnamn eller lösenord.";
  }
});

document.querySelector("#saveCommentBtn").addEventListener("click", () => {
  const text = commentInput.value;

  //innerHTML > data från textarea > manipulera sidan & hämta känslig data
  //kan tex lägga in knapp för att anropa deleteAccount()
  //Princip: Validera input
  commentOutput.textContent = text;
});

//inline html
//blandar html & js
function deleteAccount() {
  alert("Ditt konto har tagits bort permanent!");
}
