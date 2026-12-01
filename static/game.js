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

        );

        button.addEventListener("click", () => selectCard(card.id));
        cardGrid.append(button);
    });
}

async function updateGame(options) {
    try{
        const response = await fetch(apiUrl, {cache: "no-store", ...options});
        const peli = await response.json();

        if(!response.ok){
            cardMessage.textContent = peli.console.error || "pelitietojen hakeminen epäonnistui";
            return;
        }
        showGame(peli);
    } catch {
        cardMessage.textContent = "Pelitilannetta ei saatu. Lataa uudellen."
    }
}

function selectCard(cardId) {
    cardGrid.querySelectorAll("button").forEach((button)=> {
        button.disabled = true;
    });
    updateGame({
        method: "POST",
        headers: {"Content-Type"; "application/json"},
        body: JSON.stringify({card_id: cardId})
    });
}

document.getElementById("restart-button").addEventListener("click", () => {
    window.location.href = "/aarrejahti/etusivu";
});

updateGame();