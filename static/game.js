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

    // Korostetaan vuorossa olevan pelaajan tiedot
    document.getElementById("player-one").classList.toggle(
        "active-player",
        peli.vuoro === 0 && !peli.peli_loppu
    );

    document.getElementById("player-two").classList.toggle(
        "active-player",
        peli.vuoro === 1 && !peli.peli_loppu
    );

    turnMessage.textContent = peli.peli_loppu
        ? "Peli päättyi"
        : `Vuorossa: ${peli.pelaajat[peli.vuoro].nimi}`;

    cardMessage.textContent = peli.viesti;
    winnerSection.hidden = !peli.peli_loppu;
    winnerSection.classList.toggle("hidden", !peli.peli_loppu);
    if (peli.peli_loppu) {
        if (peli.voittaja === "Tasapeli") {
            winnerMessage.textContent = "Peli päättyi tasapeliin!";
        } else {
            winnerMessage.textContent = `${peli.voittaja} voitti pelin!`;
        }
    } else {
        winnerMessage.textContent = "";
    }

    cardGrid.replaceChildren();

    peli.kortit.forEach((card, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = card.naytetty ? "card card-front" : "card card-back";
        button.textContent = card.naytetty ? kortinMerkki(card.tyyppi) : "?";
        button.title = card.naytetty ? card.nimi : "";
        button.disabled = card.naytetty || peli.peli_loppu;
        button.setAttribute(
            "aria-label",
            `Kortti ${index + 1}: ${card.naytetty ? card.nimi : "käännä kortti"}`

        );

        button.addEventListener("click", () => selectCard(card.id));
        cardGrid.append(button);
    });
}

// Palautetaan kortin merkki kortin tyypin perusteella
function kortinMerkki(tyyppi) {
    if (tyyppi === "kolikko") {
        return "🪙";
    }
    if (tyyppi === "raha") {
        return "💰";
    }
    if (tyyppi === "huti") {
        return "❌";
    }
    if (tyyppi === "rosvo") {
        return "🥷";
    }
    if (tyyppi === "ryosto") {
        return "🏴‍☠️";
    }
    return "?";
}

async function updateGame(options) {
    try{
        const response = await fetch(apiUrl, {cache: "no-store", ...options});
        const peli = await response.json();

        if(!response.ok){
            cardMessage.textContent = peli.error || "pelitietojen hakeminen epäonnistui";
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
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({card_id: cardId})
    });
}

// Aloitetaan uusi peli samoilla pelaajilla
async function aloitaUudestaan() {
    const nimi1 = document.getElementById("player1-name").textContent;
    const nimi2 = document.getElementById("player2-name").textContent;

    try {
        const vastaus = await fetch("/api/start", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                player1: nimi1,
                player2: nimi2
            })
        });

        const peli = await vastaus.json();

        if (!vastaus.ok) {
            cardMessage.textContent = peli.error;
            return;
        }

        showGame(peli);

    } catch (error) {
        cardMessage.textContent = "Uuden pelin aloittaminen epäonnistui.";
        console.log(error);
    }
}

restartButton.addEventListener("click", aloitaUudestaan);

updateGame();