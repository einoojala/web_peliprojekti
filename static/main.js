// Odotetaan, että että HTML-sivu on ladattu kokonaan.
document.addEventListener("DOMContentLoaded", () => {

    // Haetaan lomake ja pelaajien nimikentät HTML:stä.
    const lomake = document.getElementById("start-form");
    const player1Input = document.getElementById("pelaaja1");
    const player2Input = document.getElementById("pelaaja2");
    const errorMessage = document.getElementById("error-message");

    // Suoritetaan toiminto, kun lomake lähetetään.
    lomake.addEventListener("submit", async (event) => {
        // Estetään sivun automaattinen uudelleenlataus.
        event.preventDefault();

        // Haetaan pelaajien nimet ja poistetaan ylimääräiset välilyönnit.
        const player1Name = player1Input.value.trim();
        const player2Name = player2Input.value.trim();

        // Tyhjennetään mahdollinen aikaisempi virheilmoitus.
        errorMessage.textContent = "";

        // Tarkistetaan, että molemmat pelaajat ovat antaneet nimensä.
        if (player1Name === "" || player2Name === "") {
            errorMessage.textContent = "Anna molempien pelaajien nimet!";
            return; // Keskeytetään, jos nimi puuttuu.
        }

        // Aloitetaan yhteys Python-palvelimeen.
        try {
            // Lähetetään pelaajien nimet palvelimelle POST-pyynöllä.
            const response = await fetch("/api/start", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json" // Määritetään tiedon muodoksi JSON.
                },
                // Muutetaan pelaajien nimet JSON-muotoon lähetystä varten.
                body: JSON.stringify({
                    player1: player1Name,
                    player2: player2Name
                })
            });

            // Vastaanotetaan palvelimen vastaus JSON-muodossa.
            const gameData = await response.json();

            // Tarkistetaan, onnistuiko pelin käynnistäminen.
            if (!response.ok || gameData.error) {
                errorMessage.textContent =
                    gameData.error || "Pelin aloittaminen epäonnistui.";
                return; // Keskeytetään, jos palvelin palauttaa virheen.
            }

            // Pelisivulle siirtyminen.
            window.location.href = "/aarrejahti/peli";

        } catch (error) {
            // Tulostetaan mahdollinen yhteysvirhe selaimen konsoliin.
            console.error("Virhe:", error);
            
            // Näytetään käyttäjälle ilmoitus yhteysongelmasta.
            errorMessage.textContent =
                "Yhteys palvelimeen epäonnistui.";
        }
    });

});


