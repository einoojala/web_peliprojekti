document.addEventListener("DOMContentLoaded", () => {

    const lomake = document.getElementById("start-form");
    const player1Input = document.getElementById("pelaaja1");
    const player2Input = document.getElementById("pelaaja2");
    const errorMessage = document.getElementById("error-message");

    lomake.addEventListener("submit", async (event) => {

        event.preventDefault();

        const player1Name = player1Input.Value.trim();
        const player2Name = player2Input.Value.trim();

        errorMessage.textContent = "";

        if (player1Name === "" || player2Name === "") {
            errorMessage.textContent = "Anna molempien pelaajien nimet!";
            return;
        }

        try {
            const response = await fetch("/api/start", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    pelaaja1: player1Name,
                    pelaaja2: player2Name
                })
            });

            const gameData = await response.json();

            if (!response.ok || gameData.error) {
                errorMessage.textContent =
                    gameData.error || "Pelin aloittaminen epäonnistui.";
                return;
            }

            // Pelisivulle siirtyminen.
            window.location.href = "/aarrejahti/peli";

        } catch (error) {
            console.error("Virhe:", error);
            errorMessage.textContent =
                "Yhteys palvelimeen epäonnistui.";
        }
    });

});


/*
help.helpButton.addEventListener("click", () => {

    document.getElementById("helpScreen").style.display = "block";
    
});

async function updateGame() {


    try {


        const rsponse = await fetch("/get_game_data");


        const gameData = await response.json();

        if (!response.ok) {
            console.error("Pelitietojen hakeminen epäonnistunut.");
            return;
        }


        if  (gameData.game_over) {


            document.getElementById("gameMessage").textContent =
                gameData.winner + " voitti pelin!";



            document.querySelectorAll(" .card").forEach(card => {
                card.disabled = true;

            });


            return;
        }

        document.getElementById("coins").textContent =
            gameData.coins;


        document.getElementById("currentPlayer").textContent =
            gameData.current_player;

    } catch (error) {

        console.error("Pelitietojen päivitys epäonnistui:", error):
    }

}


async function playCard(cardId) {

    try {

        const response = await fetch("/play_card", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                card_id: cardId
            })
        });

        const gameData = await response.json();

        if (!response.ok || gameData.error) {
            console.error(gameData.error || "Kortin pelaaminen epäonnistui.");
            return;
        }

        if (gameData.game_over) {

            document.getElementById("gameMessage").textContent =
                gameData.winner + "voitti pelin"

            document.querySelectorAll(".card").forEach(card => {
                card.disabled = true;
            })

            return;

        }

        updateGame();

    } catch (error) {

        console.error("Kortin pelaamisessa tapahtui virhe:", error);
    
    }

}


        

});
*/
