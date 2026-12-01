const cardGrid = document.getElementById("card-grid");
const turnMessage = document.getElementById("turn-message");
const cardMessage = document.getElementById("card-message");
const winnerSection = document.getElementById("winner-section");
const winnerMessage = document.getElementById("winner-message");
const restartButton = document.getElementById("restart-button");
const apiUrl = "/api/select";

winnerSection.hidden = true;

function showGame(peli) {

    document.getElementById("player1-name").textContent = peli.pelaajat[0].nimi;
    document.getElementById("player1-coins").textContent = peli.pelaajat[0].kolikot;
    document.getElementById("player2-name").textContent = peli.pelaajat[1].nimi;
    document.getElementById("player2-coins").textContent = peli.pelaajat[1].kolikot;

    turnMessage.textContent = peli.peli_loppu
        ? "Peli päättyi"
        : `Vuorossa: ${peli.pelaajat[peli.vuoro].nimi}`;

    cardMessage.textContent = peli.viesti;
    winnerSection.hidden = !peli.peli_loppu;
    winnerSection.classList.toggle("hidden", !peli.peli_loppu);
    winnerMessage.textContent = peli.peli_loppu
        ? `${peli.voittaja} voitti pelin!`
        : "";

    cardGrid.replaceChildren();

     peli.kortit.forEach((card, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = card.naytetty ? "card card-front" : "card card-back";
        button.textContent = card.naytetty ? card.nimi : "?";
        button.disabled = card.naytetty || peli.peli_loppu;
        button.setAttribute(
            "aria-label",
            `Kortti ${index + 1}: ${card.naytetty ? card.nimi : "käännä kortti"}`

}

createBoard();

function flipCard() {}

function checkForMatch() {}
