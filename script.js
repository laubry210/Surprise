const message = document.getElementById("response-message");

function clickYes() {
  message.textContent = "MINIMUUUUUM !!!";
  message.className = "msg msg-yes";

  // Redirection après 2 secondes
  setTimeout(() => {
    window.location.href = "page-yes.html";
  }, 2000);
}

function clickNo() {
  const yesButton = document.querySelector(".yes");

  // Le bouton YES grossit
  yesButton.style.width = yesButton.offsetWidth + 70 + "px";
  yesButton.style.height = yesButton.offsetHeight + 70 + "px";

  const currentFontSize = window.getComputedStyle(yesButton).fontSize;
  yesButton.style.fontSize =
    parseInt(currentFontSize, 10) + 20 + "px";

  // Message troll
  message.textContent = "C’est une blague ?";
  message.className = "msg msg-no";
}
