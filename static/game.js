const cardGrid = document.getElementById("card-grid");
const turnMessage = document.getElementById("turn-message");
const cardMessage = document.getElementById("card-message");
const winnerSection = document.getElementById("winner-section");
const winnerMessage = document.getElementById("winner-message");
const restartButton = document.getElementById("restart-button");
// Määritetään osoite, josta pelin tiedot haetaan
const apiUrl = "/api/select";

// Piilotetaan ilmoitus voittajasta pelin alussa
winnerSection.hidden = true;

function showGame(peli) {
    // Näytetään pelaajien nimet ja kolikot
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

    // Näytetään, kenen vuoro on tai onko peli jo päättynyt
    turnMessage.textContent = peli.peli_loppu
        ? "Peli päättyi"
        : `Vuorossa: ${peli.pelaajat[peli.vuoro].nimi}`;

    // Näytetään viimeisin tapahtuma
    cardMessage.textContent = peli.viesti;
    // Näytetään voittajan ilmoitus vain kun peli päättyy
    winnerSection.hidden = !peli.peli_loppu;
    winnerSection.classList.toggle("hidden", !peli.peli_loppu);

    // Näytetään voittajan nimi tai tasapeli
    if (peli.peli_loppu) {
        if (peli.voittaja === "Tasapeli") {
            winnerMessage.textContent = "Peli päättyi tasapeliin!";
        } else {
            winnerMessage.textContent = `${peli.voittaja} voitti pelin!`;
        }
    } else {
        winnerMessage.textContent = "";
    }

    // Tyhjennetään vanhat kortit ennen kuin uudet näytetään
    cardGrid.replaceChildren();

    // Käydään kaikki kortit läpi ja luodaan niille omat painikkeet
    peli.kortit.forEach((card, index) => {
        const button = document.createElement("button");
        button.type = "button";

        // Valitaan kortin tyyli tilanteen mukaan.
        button.className = card.naytetty ? "card card-front" : "card card-back";
        // Näytetään kortin merkki tai kysymysmerkki
        button.textContent = card.naytetty ? kortinMerkki(card.tyyppi) : "?";
        // Näytetään kortin nimi, kun se on käännetty
        button.title = card.naytetty ? card.nimi : "";
        // Estetään jo käännettyjen korttien ja korttien valinta, kun peli päättynyt.
        button.disabled = card.naytetty || peli.peli_loppu;
        // annetaan kortille saavutettavuutta parantava kuvaus
        button.setAttribute(
            "aria-label",
            `Kortti ${index + 1}: ${card.naytetty ? card.nimi : "Käännä kortti"}`
        );
        // Lisätään kortille toiminto korttia painettaessa ja lisätään se pelisivulle.
        button.addEventListener("click", () => selectCard(card.id));
        cardGrid.append(button);
    });
}

// Palautetaan kortin merkki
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

// Haetaan / päivitetään pelin tiedot palvelimelta
async function updateGame(options) {
    try{
        // Lähetetään pyyntö Flask-palvelimelle
        const response = await fetch(apiUrl, {cache: "no-store", ...options});
        const peli = await response.json();

        // Tarkistetaan, onnistuiko pyyntö
        if(!response.ok){
            cardMessage.textContent = peli.error || "Pelitietojen hakeminen epäonnistui";
            return;
        }
        // Päivitetään pelin tiedot sivulle.
        showGame(peli);
    } catch {
        cardMessage.textContent = "Pelitilannetta ei saatu. Lataa uudelleen."
    }
}

// Lähetetään valitun kortin tunniste palvelimelle.
function selectCard(cardId) {
    // Estetään muiden korttien painaminen tämän pyynnön aikana
    cardGrid.querySelectorAll("button").forEach((button)=> {
        button.disabled = true;
    });
    // Lähetetään valittu kortti palvelimelle
    updateGame({
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({card_id: cardId})
    });
}

// Aloitetaan uusi peli samoilla pelaajilla
async function aloitaUudestaan() {
    // Haetaan pelaajien nimet nykyisestä pelistä
    const nimi1 = document.getElementById("player1-name").textContent;
    const nimi2 = document.getElementById("player2-name").textContent;

    try {
        // Lähetetään palvelimelle pyyntö kun uusi peli aloitetaan.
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

        // Tarkistetaan, onnistuiko uuden pelin aloittaminen
        if (!vastaus.ok) {
            cardMessage.textContent = peli.error;
            return;
        }
        // Näytetään uuden pelin tiedot
        showGame(peli);

    } catch (error) {
        cardMessage.textContent = "Uuden pelin aloittaminen epäonnistui.";
        console.log(error);
    }
}
// Aloitetaan uusi peli, jos nappia painetaan ja haetaan pelin tiedot.
restartButton.addEventListener("click", aloitaUudestaan);
updateGame();