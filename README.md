# Aarrejahti

## Tiimin jäsenet

- Eino Ojala, Aapo Hannikainen, Usman Ahmad ja Liul Getachew

## Peli-idea ja tavoite

**Aarrejahti** 
- Peli on kahden pelaajan korttipeli. Sen tavoitteena on saada kolme pistettä keräämällä kolikoita, varastamalla niitä muilta tai löytämällä rahasäkin.

**Pelin kulku**
1. Pelaajat kirjoittavat nimensä etusivulla oleviin syöttökenttiin.
2. Tämän jälkeen painetaan **Aloita peli** -painiketta.
3. Pelaajat kääntävät vuorotellen yhden kortin kerrallaan.
4. Kääntämättömät kortit on merkitty kysymysmerkillä (?).
5. Kortin vaikutus toteutuu heti, kun kortti käännetään.
6. Käännetyt kortit jäävät näkyviin.

**Eri kortit:**
- Kolikko: 🪙 Saat yhden pisteen.
- Rahasäkki: 💰 Voitat pelin heti.
- Huti: ❌ Mitään ei tapahdu.
- Rosvo: 🥷 Menetät yhden pisteet, jos on pisteitä.
- Ryöstöretki: 🏴‍☠️ Saat vastustajalta yhden pisteet, jos hänellä on pisteitä.

**Voittaminen**
- Pelin voittaa saamalla kolme pistettä, joko löytämällä kolikkoja tai varastamalla kolikoita toiselta pelaajalta.
- Jos löytää rahasäkin voittaa heti. Rahasäkkejä on pelissä vain yksi kappale.

**Kestävän kehtyksen tavoite**
- Peli liittyy kestävän kehityksen tavoitteeseen 1. Ei köyhyyttä (poistaa köyhyys kaikissa sen muodoissa). Pelin kolikot kuvaavat taloudellisia resursseja, joita tarvitaan ihmisten toimeentuloon. Pelissä on kolikoita, joita kerätään ja menetetään, mikä kuvastaa taloudellisen tilanteen vaihtelua ja rahan merkitystä.

## Tärkeimmät ominaisuudet ja toiminnallisuus
- Pelissä on kaksi pelaajaa, jotka antavat itselleen nimet pelin etusivulla ennen kuin peli aloitetaan.
- Pelissä on yhteensä 50 korttia, jotka sekoitetaan satunnaiseen järjestykseen. Pelaajat kääntävät kortteja vuorotellen.
- Pelissä näytetään viestejä, jotka kertovat, mitä kortin nostamisesta tapahtui.
- Korttien vaikutukset päivittävät pelaajien pisteitä pelin aikana.
- Pelaajien nimet, pisteet ja pelin vuoro näytetään pelisivulla.
- Pelaaja voittaa, kun hän saa kolme pistettä tai löytää rahasäkin.
- Pelin tiedot tallennetaan game_data.json-tiedostoon.

## Käytetyt teknologiat
- Python: Pelin toiminnallisuus ja pelin tietojen käsittely.
- Flask: Verkkosovelluksen toteuttaminen ja eri sivujen välillä liikkuminen.
- HTML: Pelin rakenteen luominen.
- CSS: Pelin ulkoasun ja tyylien muokkaaminen.
- JavaScript: Pelin toiminnallisuus selaimessa, esim. korttien valitseminen ja tietojen näyttäminen.
- JSON: Pelin tiedot tallennetaan game_data.json-tiedostoon.

## Ulkoiset tietolähteet
- Pelin taustakuva otettu Magnific sivustolta: [https://www.magnific.com/free-photos-vectors/old-map]
- **CSS:ään** on otettu ohjeita W3Schools sivuilta: [https://www.w3schools.com/css/]
- **Python/flask** tiedostoon on otettu inspiraatiota GeeksforGeeks ja Flask.projects.com sivuilta:[https://www.geeksforgeeks.org/python/flask-rendering-templates/] ja [https://flask.palletsprojects.com/en/stable/quickstart/#routing]
- **Javascript** tiedostoihin etsimme ohjeita MDN Web Docs palvelusta: [https://developer.mozilla.org/en-US/]
- Samankaltaiseen koodiin otettiin ohjeita: [https://www.youtube.com/watch?v=NxRwIZWjLtE]

## Ohjeet sovelluksen käynnistämiseen
**Pelaaminen verkossa (Render)**
- Peli on julkaistu Render-palvelussa, joten sitä voi pelata suoraan selaimessa ilman erillistä lataamista.
- Avaa peli osoiteessa: [https://web-peliprojekti-rml5.onrender.com/aarrejahti/etusivu] ja peli on valmis pelattavaksi.

**Pelin käynnistäminen paikallisesti**
- Jos haluat pelata peliä omalla tietokoneellasi paikallisesti, noudata näitä ohjeita:

1. Lataa projektin tiedostot omalle tietokoneelle.
2. Avaa projekti koodieditorissa.
3. Luo ja aktivoi virtuaaliympäristö.
4. Asenna tarvittavat kirjastot komennolla `pip install -r requirements.txt`.
5. Käynnistä Flask-sovellus suorittamalla `app.py`-tiedosto.
6. Avaa selaimessa osoite http://127.0.0.1:3000/aarrejahti/etusivu

## Kuvaus työnjaosta
**Työnjako peliprojektissa:**

- Liul keskittyi index.html ja main.js tiedostoihin.
- Usman keskittyi instructions.html ja main.js tiedostoihin.
- Aapo keskittyi game.html ja game.js tiedostoihin.
- Eino keskittyi app.py ja style.css tiedostoihin.
- Jokaisella oli myös mahdollisuus muokata jokaisen tiedostoja, jos huomasi niissä jotain paranneltavaa tai jos keksi tavan tehdä koodin paremmalla/helpommalla tavalla.