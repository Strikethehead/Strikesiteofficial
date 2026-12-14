import React, { useEffect, useState, useCallback } from "react";
import "@/App.css";
import { Instagram, Youtube, Music2, Facebook, ChevronDown, Play, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { collabYears, getCollabItems } from './collaborationsData';
import { PhotoSlider, YearAccordion, CsfCalendarModal } from './components/LiveComponents';

// Constants
const SLIDE_INTERVAL_MS = 4000;

// Live Photos
const livePhotos = [
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/0ydxkrzu_464457066_8813138925373090_1257347684622435719_n.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/3y6ub32u_597222444_25611513428442376_9105307673946618078_n.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/i1rq9aka_597487243_25611520811774971_7613690537916246776_n.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/ntnhdcdm_597572305_25611520818441637_7686680989760503400_n.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/uniffbax_599627620_25614632388130480_1186560734310494105_n.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/c41jyybt_Strike%20The%20Head%201.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/da9sghrz_Strike%20The%20Head%202.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/qs3usoti_StrikeTheHead%20RAI.png",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/ic9a7ek5_untiebisunti2.jpg",
  "https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/nw8wuaus_Torinow2.jpg",
  "https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/e3173fe30518880a_photo_2026-12-11_22-23-21.jpg"
];

// Artist Data
const artistName = "STRIKE THE HEAD";
const artistTagline = "HIP-HOP HEAD DAL 1998";
const videoId = "4cwdmZ2DHP0";

const socialInstagram = "https://www.instagram.com/strikethehead/";
const socialYoutube = "https://www.youtube.com/@striketheheadofficial";
const socialSpotify = "https://open.spotify.com/intl-it/artist/73z0OCKr558bQfMGcA2kIv?si=iKTIsQLTS6yw1cekv_obHw";
const socialFacebook = "https://www.facebook.com/striketheheadofficial";

const heroImage = "https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/ba89ff691cf16ea7_Poetrix1.webp";

// CSF Carmagnola Calendar Image
const csfCalendarImage = "https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/5z6tufx9_DJ%20SET%20CSF%20AGGIORNATI%20.jpg";

const livePerformances = [
  { year: "2027", date: "25 Aprile", event: "CSF-Pro Villafranca - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "11 Aprile", event: "CSF-Cuneo - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "14 Marzo", event: "CSF-Vanchiglia - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "7 Marzo", event: "CSF-Spartak - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "21 Febbraio", event: "CSF-Albese - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "7 Febbraio", event: "CSF-Pro Dronero - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "24 Gennaio", event: "CSF-G. Centallo - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2027", date: "10 Gennaio", event: "CSF-Monregale - DJ e Speaker Ufficiale CSF Carmagnola - Stadio Comunale", location: "Carmagnola" },
  { year: "2026", event: "DJ E SPEAKER UFFICIALE CSF CARMAGNOLA QUEEN CAR - STADIO COMUNALE - ELENCO DATE", location: "Carmagnola", hasImage: true },
  { year: "2026", date: "22 Novembre", event: "Aiko's Birthday Jam - DA GIAU", location: "Torino" },
  { year: "2026", date: "14-15 Novembre", event: "53RD Universal Zulu Nation Anniversary + 30th Anniversary Fightin Soul - Notorius + Sporting Dora", location: "Torino" },
  { year: "2026", date: "27 Settembre", event: "ristorante Antefora - STRIKE THE HEAD DJ SET", location: "Pralormo" },
  { year: "2026", date: "26 Settembre", event: "STRIKE THE HEAD DJ SET - festa privata", location: "Carmagnola" },
  { year: "2026", date: "19 Settembre", event: "Live showcase - IO STO CON VALE - evento benefico Fibrosi Cistica - Lavanderie a Vapore", location: "Collegno" },
  { year: "2026", date: "13 Settembre", event: "BUSCA COMICS - con VIDEOGAMES GENERATION", location: "Busca" },
  { year: "2026", date: "5-6 Settembre", event: "COMICS STREET 2 - con VIDEOGAMES GENERATION / STRIKE THE HEAD - Fiera Nazionale del Peperone", location: "Carmagnola" },
  { year: "2026", date: "26 Luglio", event: "CYPHA KINGS - Giuria contest con Mastafive", location: "Bassano del Grappa" },
  { year: "2026", date: "25-26 Luglio", event: "10 ELEMENTS HIP HOP CAMP ZULU NATION - STRIKE THE HEAD lesson \"Tecniche di scrittura\"", location: "Bassano del Grappa" },
  { year: "2026", date: "18 Luglio", event: "Cena sotto le stelle - ristorante Antefora - STRIKE THE HEAD DJ SET", location: "Pralormo" },
  { year: "2025", event: "BBC S4C - Live con MR PHORMULA", location: "Galles, UK" },
  { year: "2025", event: "Strike The Head Dj Set AfterParty - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2025", event: "Dj e Speaker Ufficiale CSF CARMAGNOLA QUEEN CAR - Stadio Comunale", location: "Carmagnola" },
  { year: "2024", event: "I Love Rappone Show your Skillz", location: "Genova" },
  { year: "2024", event: "Dj e Speaker Ufficiale CSF CARMAGNOLA QUEEN CAR - Stadio Comunale", location: "Carmagnola" },
  { year: "2023", event: "WE GOT FLAVA - Hot Block Radio", location: "Italia" },
  { year: "2023", event: "Presentazione Hot Flava - Shabba", location: "Cantù" },
  { year: "2022", event: "Rap from da Province - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2021", event: "Radio Bianconera - Canale 60 (speciale Videogames)", location: "Italia" },
  { year: "2021", event: "Rap Workshop - Festival Intrecci a Casa Frisco", location: "Carmagnola" },
  { year: "2021", event: "JMB's Party - Jamaica Music Bar", location: "Pianezza" },
  { year: "2021", event: "Strike The Head Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2020", event: "We Got Flava - ForMusic Tv", location: "Italia" },
  { year: "2020", event: "GIOVG Videogames Generation - ForMusicTv", location: "Italia" },
  { year: "2020", event: "Zanzibar Jam - Zanzibar", location: "Vinovo" },
  { year: "2020", event: "We Got Flava - RapBeatsRadio", location: "Italia" },
  { year: "2018", event: "Fossa dei leoni freestyle Battle", location: "Baldichieri" },
  { year: "2018", event: "Strike The Head Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2018", event: "Strike The Head Dj Set - Sfilata di moda @ Casa Del Regalo", location: "Carmagnola" },
  { year: "2017", event: "Happy Hour - Vida Network", location: "Italia" },
  { year: "2017", event: "BM PARTY - Jamaica Music Bar", location: "Pianezza" },
  { year: "2017", event: "Hiphop.it Radio Show - Radio Godot", location: "Italia" },
  { year: "2017", event: "Cantiere", location: "Milano" },
  { year: "2017", event: "Strike The Head Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2017", event: "Gatekeepaz Reunion - Spazio 211", location: "Torino" },
  { year: "2017", event: "HALLOWEEN PARTY B.M. Records - Red And Black", location: "Asti" },
  { year: "2017", event: "Live DI ZONA", location: "Fossano" },
  { year: "2016", event: "Videogames Generation - Vida Network", location: "Italia" },
  { year: "2016", event: "Dj Set @ Armonia", location: "Carignano" },
  { year: "2016", event: "Strike The Head Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2016", event: "Strike The Head Dj Set - La Cina di Wu", location: "Bra" },
  { year: "2015", event: "Torinight - Torinow (speciale Videogames)", location: "Italia" },
  { year: "2015", event: "Documentario RAI 'I GIGANTI'", location: "Italia" },
  { year: "2015", event: "Rock the Bells - Strike The Head Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "Manifesto Live - AUDIODROME", location: "Moncalieri" },
  { year: "2015", event: "HALL OF FAME JAM - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "Torino Connection Rap - Pub Rolling Stone", location: "Torino" },
  { year: "2015", event: "La Grande truffa dell'Angius Jam", location: "Chivasso" },
  { year: "2015", event: "I Love Hip Hop Dj Set - Borgo San Martino", location: "Bra" },
  { year: "2015", event: "SanbernRace - Official DJ", location: "Sanbernardo di Carmagnola" },
  { year: "2015", event: "Conferenza Zulu Nation - diJAMbre", location: "Chivasso" },
  { year: "2015", event: "Videogames Generation Night - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "CINEMUSIC Dj Set con Paolo Marocco Dj - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "Grigliata e Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "Dj Set Aperitivo in console - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "Strike The Head DJ Set Hip-Hop & G.Soul - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2015", event: "Hip-Hop Workshop - Scuola Gianni Rodari", location: "Sant'Ambrogio di Torino" },
  { year: "2014", event: "Videogames Generation - ForMusic Tv", location: "Italia" },
  { year: "2014", event: "Torinight - Torinow (speciale Videogames)", location: "Italia" },
  { year: "2014", event: "UNTI E BISUNTI 2 - D-MAX", location: "Italia" },
  { year: "2014", event: "Super Jam - El Barrio", location: "Torino" },
  { year: "2014", event: "THIS IS JAM - Piazza rossa", location: "Nichelino" },
  { year: "2014", event: "THE MOVEMENT PARTY BM RECORDS ALL STARS - Laser disco club", location: "Brescia" },
  { year: "2014", event: "THE MOVEMENT PARTY BM RECORDS ALL STARS - Barrio's", location: "Milano" },
  { year: "2014", event: "Music 360 Hits Dj Set - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2014", event: "RAP IN BAND - Murazzi", location: "Torino" },
  { year: "2014", event: "THA BOMB - C.S.A. Murazzi", location: "Torino" },
  { year: "2014", event: "Rap in Band - Band in Barriera", location: "Torino" },
  { year: "2014", event: "Park Jam - Parco Sanbui", location: "Torino" },
  { year: "2014", event: "Open Afrika Bambaata feat. Donald D - Hiroshima", location: "Torino" },
  { year: "2014", event: "Cocktail Party Dj Set - Gianduia", location: "Sanfrè" },
  { year: "2014", event: "APERICENA CON DJ SET - Le Ginestre Jazz Club", location: "Torino" },
  { year: "2013", event: "In Da Clip - ForMusic Tv", location: "Italia" },
  { year: "2013", event: "Opening Jam per gli ONYX - Audiodrome", location: "Moncalieri" },
  { year: "2013", event: "Rap Race 2 - Ippodromo del Mediterraneo", location: "Siracusa" },
  { year: "2013", event: "Rap Race 2 - Ippodromo Capannelle", location: "Roma" },
  { year: "2013", event: "BM Party - Jamaica Music Bar", location: "Pianezza" },
  { year: "2013", event: "Rap in Ring", location: "Villastellone" },
  { year: "2013", event: "Fuori per il cash - Hiroshima", location: "Torino" },
  { year: "2013", event: "Fight Club - Patchanka", location: "Chieri" },
  { year: "2013", event: "Dj Set - Zip Club", location: "Torino" },
  { year: "2013", event: "Dj Set More Faya! - Jamaica Pub", location: "Sanfrè" },
  { year: "2013", event: "Cap10100", location: "Torino" },
  { year: "2013", event: "Massive Dynamic Jam - Zip Club", location: "Torino" },
  { year: "2013", event: "Fuori per il cash - Jamaica", location: "Pianezza" },
  { year: "2012", event: "Torino First Foundation Jam - Hiroshima", location: "Torino" },
  { year: "2012", event: "Hertz Music party - Grooving Club", location: "Torino" },
  { year: "2012", event: "Fight Club - Circolo Arci Margot", location: "Carmagnola" },
  { year: "2012", event: "One Soul Jam", location: "Torino" },
  { year: "2012", event: "Rap in Ring", location: "Villastellone" },
  { year: "2011", event: "Mastafive + Strike The Head - Open Beppe Grillo", location: "Carmagnola" },
  { year: "2011", event: "Open per PULA+ - Chalet", location: "Torino" },
  { year: "2010", event: "Marco Polo, Torae & Ruste Juxx live - Lapsus", location: "Torino" },
  { year: "2010", event: "Reggae Meet Hip-Hop vol.2 - Askatasuna", location: "Torino" },
  { year: "2010", event: "Zulu Party", location: "Avigliana" },
  { year: "2010", event: "Fuori per il Cash - Murazzi", location: "Torino" },
  { year: "2010", event: "Fuori per il cash", location: "Fano" },
  { year: "2010", event: "Club Underground", location: "Pinerolo" },
  { year: "2010", event: "ChaChaRum! - THE VILLAGE", location: "Torino" },
  { year: "2010", event: "Foundation Jam", location: "Ancona" },
  { year: "2010", event: "B.M. Records @ M.E.I.", location: "Faenza" },
  { year: "2010", event: "Fight Club - Patchanka", location: "Chieri" },
  { year: "2010", event: "Rap Turin Via val Prato", location: "Torino" },
  { year: "2010", event: "Rivolution Jam", location: "Rivoli" },
  { year: "2010", event: "Jazz Jam Session - Le Ginestre Jazz Club", location: "Torino" },
  { year: "2009", event: "Nichelino Sound Festival", location: "Nichelino" },
  { year: "2009", event: "Club Underground", location: "Pinerolo" },
  { year: "2009", event: "Taurus", location: "Torino" },
  { year: "2009", event: "Caffè Tritolo", location: "Avigliana" },
  { year: "2008", event: "Chalet", location: "Torino" },
  { year: "2008", event: "Stoner", location: "Torino" },
  { year: "2008", event: "Caffè Tritolo", location: "Avigliana" },
  { year: "2008", event: "Caffè Tritolo", location: "Avigliana" },
  { year: "2008", event: "School Tribe", location: "Carmagnola" },
  { year: "2007", event: "15' Hip-Hop - Radio City Vercelli", location: "Italia" },
  { year: "2007", event: "Live", location: "Genova" },
  { year: "2007", event: "Titty Twister", location: "San Benedetto del Tronto" },
  { year: "2006", event: "RAPP.IT - RVS Net (Radio Video Scicli FM)", location: "Italia" },
  { year: "2006", event: "Torino Rap Live", location: "Carmagnola" },
  { year: "2006", event: "DINASTY LIVE CLUB", location: "Rivalta di La Morra - Cuneo" },
  { year: "2006", event: "IDEA CLUB", location: "Torino" },
  { year: "2006", event: "UNDERGROUND WARS - Stoner", location: "Collegno" },
  { year: "2006", event: "Shoney Cafè", location: "Bra" },
  { year: "2005", event: "Music & Movie - SKY TV", location: "Italia" },
  { year: "2005", event: "Jazz/Rap Jam Session con la band Apeiron", location: "Carmagnola" },
  { year: "2005", event: "Spapo' Karma Festival", location: "Carmagnola" },
  { year: "2005", event: "Live showcase insieme a Ensi @ SABBIE MOBILI", location: "Bergamo" },
  { year: "2004", event: "A Noi Piace L'Hip-Hop", location: "Carmagnola" },
  { year: "2004", event: "Tecniche Perfette - Patchanka", location: "Chieri" },
  { year: "2004", event: "HIPHOP PARTY - SPAPO'", location: "Carmagnola" },
  { year: "2004", event: "Babylon", location: "Bra" },
  { year: "2004", event: "INVASIONE MIXTAPE PARTY - Transistor", location: "Torino" },
  { year: "2004", event: "FINAL SCRATCH PARTY - PLAID", location: "Cuneo" },
  { year: "2004", event: "UNITED ROOTS", location: "Fossano" },
  { year: "2004", event: "TECNICHE PERFETTE - Spapo'", location: "Carmagnola" },
  { year: "2004", event: "JAM IN ONORE DI KIERE (R.I.P.) - Parco Trotter", location: "Milano" },
  { year: "2004", event: "FULL STYLE", location: "Marina di Pisa" },
  { year: "2004", event: "IL BATTITO DEL SOTTOSUOLO JAM", location: "Belluno" },
  { year: "2004", event: "ONE NATION UNDER THE GROOVE - Jail", location: "Legnano" },
  { year: "2004", event: "Live showcase XXXX", location: "Limone Piemonte" },
  { year: "2004", event: "CENTRODENTRO", location: "Torino" },
  { year: "2003", event: "Pagella Rock", location: "Savigliano" },
  { year: "2003", event: "Pagella Rock", location: "Fossano" },
  { year: "2003", event: "Apertura per i JUNGLE BROTHERS - Hiroshima", location: "Torino" },
  { year: "2003", event: "Tecniche Perfette - Patchanka", location: "Chieri" },
  { year: "2003", event: "Arte Giovani", location: "Savigliano" },
  { year: "2003", event: "TECNICHE PERFETTE", location: "Moncalieri" },
  { year: "2003", event: "Festa della Birra", location: "Lusernetta" },
  { year: "2003", event: "Centro Giovani", location: "Asti" },
  { year: "2003", event: "Sagra Del Peperone", location: "Carmagnola" },
  { year: "2003", event: "HIPHOP PARTY - SPAPO'", location: "Carmagnola" },
  { year: "2003", event: "Natale a Colori - HIPHOP PARTY XMAS - SPAPO'", location: "Carmagnola" },
  { year: "2002", event: "Spray Art 2", location: "Chieri" },
  { year: "2001", event: "Spray Art", location: "Chieri" },
  { year: "1999", event: "Tam-Tam Boum Cha", location: "Carmagnola" }
];

const biographyText = `Sulla scena dal 1998, membro di Zulu Nation Italia, e della Gatekeepaz crew. Artista indipendente di B.M.records, OneDayLabel, e KOF97.

Viene notato nel 2002 su ERMAGEDDON di Erma stampato da Vitaminic, nel 2003 DJ MESTA lo inserisce in INVASIONE MIXTAPE vol.1 con il suo gruppo di allora le "Menti Folli" insieme a Kyosho, nel 2004 fa parte della compilation "HIP HOP UNITED a european Hip-Hop compilation", distribuito da FAT BEATS nei Paesi Bassi, nello stesso anno esce in edicola con il singolo "SOGNI" prodotto da Mastafive inserito nel "Sampler03" allegato a DABOMB MAGAZINE, e nel 2005 su "Dammi un beat" di Mastafive distribuito in edicola, lo stesso anno è ospite del programma "Music & Movie" su Italia Teen Television di SKY TV con Tiso e Daniela Ferolla (Miss Italia 2001) e selezionato per l'omonima compilation distribuita nei negozi.

Nel 2006 partecipa a "Dhiram records mixtape" di El Invikto, unico italiano partecipante oltre a Fabri Fibra. Nel 2007 esce il suo primo album "Prima di dormire", mentre le collaborazioni internazionali continuano tra Italia, Polonia, Ungheria e Colombia.

Nel 2009 il produttore Francese James Digger lo contatta per partecipare al suo album "Babytraxx is James Digger", Strike tira in ballo tutta la crew, "C'est le crew" vede sulla produzione francese gran parte dei Gate Keepaz. Nello stesso anno il singolo prodotto da BBoy Enea "Non mi conosci" viene inserito nella Compilation di Groove Magazine "Training Day".

Nel 2010 viene interamente prodotto dallo spagnolo Bustaphort realizzando l'EP "Disturbi del sonno".

Nel 2011 realizza insieme a Coolkitz un album scritto e registrato in 24 ore "OneDayMaking" e nel 2012 entra nella compilation "4MYPEOPLE vol.1" in allegato a WEGOTFLAVA, Magazine di cui è anche redattore.

Nel 2013 dopo l'uscita dell'EP "Amare non basta mai", DJ Jad (Articolo 31) realizza per Strike gli scratch di "Inmortal" inserita nel disco "Tridream state" omaggio a Nujabes prodotto dal team spagnolo G.SOUL (Bustaphort & Arlan).

Nel 2014 la collaborazione con "il Sarto" continua nel singolo "UPPERGROUND" prodotto proprio da DJ JAD. Lo stesso anno compare nel programma televisivo "UNTI E BISUNTI 2" su D-MAX. Sempre nel 2014 forma insieme a Dragwan il duo "Manifesto" che li porterà ad un'unica pubblicazione, un doppio singolo in Vinile prodotto da Lefty (Leftside) per B.M.records dal titolo "Seriamente/Il tuo obiettivo è il sole".

Nel 2015 compare nel documentario RAI "I GIGANTI" e finisce su Billboard USA con il progetto #HIPHOPISHIPHOP brano internazionale realizzato per l'UNICEF dal koreano San-E a cui prende parte anche la leggenda KRS-One.

Le collaborazioni internazionali proseguono con Mr Phormula nell'album "LLWYBRAU" in Galles, e con Emcee M in Polonia con "Internationall Hip-Hop" a cui prende parte anche Donald D e molti altri artisti da varie parti del Mondo.

Nel 2016 pubblica il doppio singolo "Incisa sulla pietra/Equilibri" 2 brani prodotti da Ice One.

Nel 2017 l'indonesiano Rand Slam lo chiama a partecipare nel suo disco "RIMAJINASI" premiato come miglior album Hip-Hop di quell'anno su Rolling Stone Indonesia.

Nel 2023 a distanza di 10 anni dall'ultima pubblicazione torna a fare dischi insieme a Coolkitz con "Diamanti Grezzi" un disco dalle sonorità Golden Age, accolto molto positivamente dalla critica, nonostante si discosti dal trend musicale del momento, ottiene passaggi importanti in Radio FM in Francia, Inghilterra e Galles, oltre ad alcune piccole realtà in Italia.

Dal 2024 Strike è Dj e Speaker ufficiale della squadra di Calcio CSF CARMAGNOLA QUEEN CAR.

Nel 2025 Strike collabora nuovamente con MR PHORMULA nel brano "Cymru i'r Eidal (Dal Galles all'Italia)" e performa live insieme a lui sul canale S4C del famoso network televisivo della BBC.

Nel 2026 vedrà la luce il nuovo album realizzato insieme a Coolkitz.`;

// Navbar Component
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} data-testid="navbar">
      <div className="container flex items-center justify-between">
        <a href="#home" className="navbar-logo" data-testid="navbar-logo">
          <img src="https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/y9a6m9b9_strike%20logo%20trasparente%20bianco.png" alt="Strike The Head" className="h-20 md:h-24" />
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#video" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300" data-testid="nav-video">
            Video
          </a>
          <a href="#bio" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300" data-testid="nav-bio">
            Bio
          </a>
          <a href="#discografia" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300" data-testid="nav-discografia">
            Discografia
          </a>
          <a href="#live" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300" data-testid="nav-live">
            Live
          </a>
          <a href="#interviste" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300" data-testid="nav-interviste">
            Press
          </a>
          <a href="#collaborazioni" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300" data-testid="nav-collaborazioni">
            Feat
          </a>
          <a href="https://elasticstage.com/onedaylab" target="_blank" rel="noopener noreferrer" className="text-sm tracking-widest uppercase text-[#D4AF37] hover:text-white transition-colors duration-300" data-testid="nav-buy">
            Buy
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a href={socialInstagram} target="_blank" rel="noopener noreferrer" className="social-link w-10 h-10" data-testid="nav-instagram">
            <Instagram size={18} />
          </a>
          <a href={socialYoutube} target="_blank" rel="noopener noreferrer" className="social-link w-10 h-10" data-testid="nav-youtube">
            <Youtube size={18} />
          </a>
          <a href={socialSpotify} target="_blank" rel="noopener noreferrer" className="social-link w-10 h-10" data-testid="nav-spotify">
            <Music2 size={18} />
          </a>
          <a href="https://coolkitz.it/" target="_blank" rel="noopener noreferrer" data-testid="nav-coolkitz">
            <img src="https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/d12314f9a523b53f_coolkitz.png" alt="Coolkitz" className="h-6 md:h-8 object-contain" />
          </a>
          <a href="https://www.zulunation.it/" target="_blank" rel="noopener noreferrer" data-testid="nav-zulu">
            <img src="https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/6x4jzaon_LOGO%20%20ZULU%20NATION%20ITALIA.png" alt="Zulu Nation Italia" className="h-12 w-12 md:h-20 md:w-20 object-contain" />
          </a>
        </div>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="home" className="hero-section" data-testid="hero-section">
      <div 
        className="hero-bg"
        style={{ backgroundImage: `url('${heroImage}')` }}
      />
      <div className="hero-overlay" />
      
      <div className="hero-content">
        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-zinc-400 mb-4 animate-fadeInUp opacity-0" style={{ animationDelay: "0.2s" }}>
          Zulu Nation Italia • Gatekeepaz Crew
        </p>
        <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl tracking-tight uppercase mb-6 animate-fadeInUp opacity-0" style={{ animationDelay: "0.4s" }} data-testid="hero-title">
          {artistName}
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 mb-8 animate-fadeInUp opacity-0" style={{ animationDelay: "0.6s" }}>
          {artistTagline}
        </p>
        <a 
          href="#video" 
          className="btn-primary animate-fadeInUp opacity-0" 
          style={{ animationDelay: "0.8s" }}
          data-testid="hero-cta"
        >
          <Play size={18} />
          Guarda l&apos;ultimo video
        </a>
      </div>

      <div className="scroll-indicator" data-testid="scroll-indicator">
        <span className="text-xs tracking-widest uppercase">Scorri</span>
        <ChevronDown size={20} />
      </div>
    </section>
  );
};

// New Album Section - POETRIX
const RELEASE_DATE = new Date("2026-12-18T00:00:00+01:00").getTime();

const getTimeLeft = () => {
  const diff = Math.max(0, RELEASE_DATE - Date.now());
  return {
    giorni: Math.floor(diff / 86400000),
    ore: Math.floor(diff / 3600000) % 24,
    minuti: Math.floor(diff / 60000) % 60,
    secondi: Math.floor(diff / 1000) % 60,
    done: diff === 0,
  };
};

const Countdown = () => {
  const [time, setTime] = useState(getTimeLeft);
  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  if (time.done) {
    return <p className="text-center text-[#D4AF37] font-heading text-3xl uppercase tracking-wider mb-12" data-testid="countdown-done">Ora disponibile</p>;
  }

  return (
    <div className="flex justify-center gap-3 sm:gap-6 mb-12" data-testid="poetrix-countdown">
      {["giorni", "ore", "minuti", "secondi"].map((unit) => (
        <div key={unit} className="w-16 sm:w-24 py-3 sm:py-4 border border-[#D4AF37]/30 bg-black/40 text-center">
          <span className="block font-heading text-3xl sm:text-5xl text-[#D4AF37] tabular-nums" data-testid={`countdown-${unit}`}>
            {String(time[unit]).padStart(2, "0")}
          </span>
          <span className="block text-[10px] sm:text-xs tracking-[0.2em] uppercase text-zinc-500 mt-1">{unit}</span>
        </div>
      ))}
    </div>
  );
};

const NewAlbumSection = () => {
  const albumCover = "https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/5a5e656156876c59_COVER_ALBUM.webp";
  const pressKitUrl = "https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/ce936af3a909d9c8_PRESS_KIT_MULTILANGUAGE.zip";

  return (
    <section id="new-album" className="section py-20" style={{ background: "linear-gradient(180deg, #0A0A0A 0%, #1a1a1a 50%, #0A0A0A 100%)" }} data-testid="new-album-section">
      <div className="container">
        <div className="w-full max-w-[360px] mx-auto mb-16 animate-fadeInUp" data-testid="poetrix-preview-video">
          <div className="relative w-full aspect-[9/16] border border-[#D4AF37]/30 overflow-hidden">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/Z66ypL1I1Ag?rel=0&modestbranding=1"
              title="POETRIX in anteprima al Be! Comics Xmas 2026 a Torino"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <Countdown />

        <div className="text-center mb-8">
          <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-2 animate-fadeInUp">Nuovo Album</p>
          <h2 className="font-heading text-4xl md:text-5xl uppercase tracking-wider animate-fadeInUp">In Uscita Il 18 Dicembre</h2>
        </div>
        
        <div className="flex flex-col items-center">
          {/* Album Cover */}
          <div className="max-w-md mx-auto mb-8 animate-fadeInUp">
            <img 
              src={albumCover} 
              alt="POETRIX - CoolKitz & Strike The Head" 
              className="w-full aspect-square object-cover border-4 border-[#D4AF37]/30 shadow-2xl hover:border-[#D4AF37] transition-all duration-500 hover:scale-105"
              data-testid="new-album-cover"
            />
          </div>
          
          {/* Album Info */}
          <div className="text-center mb-8">
            <h3 className="font-heading text-3xl md:text-4xl uppercase tracking-wider text-[#D4AF37] mb-2">POETRIX</h3>
            <p className="text-zinc-400 text-lg tracking-widest uppercase">CoolKitz & Strike The Head</p>
          </div>
          
          {/* Press Kit Download */}
          <div className="text-center">
            <p className="text-sm tracking-[0.2em] uppercase text-zinc-500 mb-4">Multilanguage Press-Kit Download</p>
            <a 
              href={pressKitUrl}
              download="PRESS_KIT_MULTILANGUAGE.zip"
              className="inline-flex items-center gap-4 px-8 py-4 bg-[#D4AF37] text-black font-bold tracking-wider uppercase hover:bg-white transition-colors duration-300"
              data-testid="press-kit-download"
            >
              <span className="text-2xl">🇮🇹</span>
              <span className="text-2xl">🇬🇧</span>
              <span className="text-2xl">🇪🇸</span>
              <span className="text-2xl">🇫🇷</span>
              <span className="text-2xl">🇯🇵</span>
              <span className="ml-2">Download Press-Kit</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Video Section
const allVideos = [
  { id: "4cwdmZ2DHP0", title: "Video Principale" },
  { id: "OWIu6YI6PKc", title: "SOLO PER QUESTO" },
  { id: "Oqrs_e60Bv4", title: "Come Sun Tzu" },
  { id: "8NTZ1YgvJkA", title: "Mr Phormula" }
];

const VideoSection = () => {
  return (
    <section id="video" className="section" style={{ background: "#050505" }} data-testid="video-section">
      <div className="container">
        <h2 className="section-title animate-fadeInUp">Video</h2>
        
        {/* Video principale */}
        <div className="video-container animate-fadeInUp mb-12" style={{ animationDelay: "0.2s" }} data-testid="video-container">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
            title="Strike The Head - Ultimo Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Altri video */}
        <h3 className="text-sm tracking-[0.2em] uppercase text-[#D4AF37] mb-6">Altri Video</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="video-grid">
          {allVideos.slice(1).map((video, index) => (
            <div 
              key={video.id}
              className="video-thumb animate-fadeInUp"
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              data-testid={`video-thumb-${index}`}
            >
              <div className="aspect-video border border-white/10 hover:border-[#D4AF37]/50 transition-colors duration-300 overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a 
            href={socialYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
            data-testid="youtube-link"
          >
            Vedi tutti i video su YouTube
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

// Biography Section
const BioSection = () => {
  const [expanded, setExpanded] = useState(false);
  const paragraphs = biographyText.split('\n\n');
  const shortBio = paragraphs.slice(0, 3);
  const displayBio = expanded ? paragraphs : shortBio;

  return (
    <section id="bio" className="section" style={{ background: "#0A0A0A" }} data-testid="bio-section">
      <div className="container">
        <div className="bio-section">
          <div className="bio-image animate-slideInLeft" data-testid="bio-image">
            <img 
              src="https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/24e7dd2049062121_strike%20sito.webp" 
              alt="Strike The Head"
            />
          </div>
          <div className="animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            <p className="text-sm tracking-[0.2em] uppercase text-[#D4AF37] mb-4">Biografia</p>
            <h2 className="section-title mb-8" style={{ marginBottom: "2rem" }}>La Storia</h2>
            <div className="text-zinc-400 leading-relaxed space-y-4" data-testid="bio-text">
              {displayBio.map((paragraph, index) => (
                <p key={`bio-paragraph-${index}`}>{paragraph}</p>
              ))}
            </div>
            <button 
              onClick={() => setExpanded(!expanded)}
              className="mt-6 text-sm tracking-widest uppercase text-[#D4AF37] hover:text-[#FCD34D] transition-colors duration-300"
              data-testid="bio-expand-btn"
            >
              {expanded ? "Mostra meno" : "Leggi tutto"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Album Card Content Component
const AlbumCardContent = ({ type, year, title, artist, coverImage, spotifyUrl, buyUrl, buyLabel = "Acquista" }) => (
  <>
    {coverImage && (
      <div className="album-cover mb-4">
        <img 
          src={coverImage} 
          alt={title} 
          className="w-full aspect-square object-cover"
        />
      </div>
    )}
    <p className="album-type">{type}</p>
    <p className="album-year">{year}</p>
    <h4 className="album-title">{title}</h4>
    <p className="album-artist">{artist}</p>
    {spotifyUrl && (
      <div className="mt-3 flex items-center gap-2 text-[#1DB954] text-sm">
        <Music2 size={14} />
        <span className="tracking-wider uppercase">Ascolta su Spotify</span>
      </div>
    )}
    {buyUrl && !spotifyUrl && (
      <div className="mt-3 flex items-center gap-2 text-[#D4AF37] text-sm">
        <ExternalLink size={14} />
        <span className="tracking-wider uppercase">{buyLabel}</span>
      </div>
    )}
  </>
);

// Album Card Component
const AlbumCard = ({ type, year, title, artist, index, coverImage, spotifyUrl, buyUrl, buyLabel }) => {
  const linkUrl = spotifyUrl || buyUrl;
  
  if (linkUrl) {
    return (
      <a 
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="album-card animate-fadeInUp block" 
        style={{ animationDelay: `${index * 0.1}s` }}
        data-testid={`album-card-${index}`}
      >
        <AlbumCardContent type={type} year={year} title={title} artist={artist} coverImage={coverImage} spotifyUrl={spotifyUrl} buyUrl={buyUrl} buyLabel={buyLabel} />
      </a>
    );
  }

  return (
    <div 
      className="album-card animate-fadeInUp" 
      style={{ animationDelay: `${index * 0.1}s` }}
      data-testid={`album-card-${index}`}
    >
      <AlbumCardContent type={type} year={year} title={title} artist={artist} coverImage={coverImage} spotifyUrl={spotifyUrl} buyUrl={buyUrl} buyLabel={buyLabel} />
    </div>
  );
};

// Discography Section
const DiscographySection = () => {
  return (
    <section id="discografia" className="section" style={{ background: "#050505" }} data-testid="discography-section">
      <div className="container">
        <h2 className="section-title animate-fadeInUp">Discografia</h2>
        
        {/* Albums */}
        <div className="mb-12">
          <h3 className="text-sm tracking-[0.2em] uppercase text-[#D4AF37] mb-6">Album</h3>
          <div className="discography-grid" data-testid="albums-grid">
            <AlbumCard type="Album" year="2023" title="Diamanti Grezzi" artist="Coolkitz & Strike The Head" index={0} coverImage="https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/8lhm3038_diamanti%20grezzi%20cover.jpg" spotifyUrl="https://open.spotify.com/intl-it/album/6jGFW5k7IkdKY4aIBQ6YnK" />
            <AlbumCard type="Album" year="2011" title="One Day Making" artist="Coolkitz & Strike The Head" index={1} coverImage="https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/bcdc715a88da0247_a1397505090_10.jpg" spotifyUrl="https://open.spotify.com/intl-it/album/6FBR1p0kFiLRrm1VI0hBx9" />
            <AlbumCard type="Album" year="2007" title="Prima di dormire" artist="Strike The Head" index={2} coverImage="https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/vklrfe08_StrikeTheHeadPrimadidormire.jpg" spotifyUrl="https://open.spotify.com/intl-it/album/0C2gD9a5g9ESgsfDcW28Rr" />
          </div>
        </div>

        {/* EPs */}
        <div>
          <h3 className="text-sm tracking-[0.2em] uppercase text-[#D4AF37] mb-6">EP</h3>
          <div className="discography-grid" data-testid="eps-grid">
            <AlbumCard type="EP" year="2020" title="#" artist="Strike The Head" index={0} coverImage="https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/d612e6a0a28d6b44_ChatGPT%20Image%203%20lug%202026%2C%2016_57_58.png" buyUrl="https://elasticstage.com/onedaylab/releases/album" />
            <AlbumCard type="EP" year="2014" title="Amare non basta mai" artist="Strike The Head" index={1} coverImage="https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/ghvrm7f1_amare%20nonbasta.jpg" spotifyUrl="https://open.spotify.com/intl-it/album/2vNiXGvhljni10oCwzT4le" />
            <AlbumCard type="EP" year="2010" title="Disturbi del sonno" artist="Strike The Head" index={2} coverImage="https://customer-assets.emergentagent.com/job_beat-maker-75/artifacts/7ss110iw_distrurbi.jpg" spotifyUrl="https://open.spotify.com/intl-it/album/0jOVJRfNwsM13YQaj7L9mQ" />
          </div>
        </div>

        {/* Mixtapes */}
        <div className="mt-12">
          <h3 className="text-sm tracking-[0.2em] uppercase text-[#D4AF37] mb-6">Mixtape</h3>
          <div className="discography-grid" data-testid="mixtapes-grid">
            <AlbumCard type="Mixtape" year="2013" title="Curriculum Vitae" artist="Strike The Head" index={0} coverImage="https://customer-assets-4nw71qhi.emergentagent.net/job_fe33a626-ca8c-49fb-b337-f6c7f76dd4b2/artifacts/1ed7e60b7a92507f_curriculum%20vitae%20mixtape.jpg" buyUrl="https://bmrecords.bandcamp.com/album/curriculum-vitae-mixtape" buyLabel="Scarica" />
          </div>
        </div>
      </div>
    </section>
  );
};

// Live Section
const LiveSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedYear, setExpandedYear] = useState(null);
  const [showCsfModal, setShowCsfModal] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % livePhotos.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + livePhotos.length) % livePhotos.length);
  }, []);

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Handle ESC key and body scroll lock for modal
  useEffect(() => {
    if (!showCsfModal) return;
    
    document.body.style.overflow = 'hidden';
    const handleEsc = (e) => {
      if (e.key === 'Escape') setShowCsfModal(false);
    };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [showCsfModal]);

  // Group performances by year (memoized calculation)
  const groupedPerformances = livePerformances.reduce((acc, perf) => {
    const yearNum = parseInt(perf.year);
    let groupKey;
    
    if (yearNum >= 2026) {
      groupKey = perf.year; // Keep individual years for 2026+
    } else if (yearNum >= 2021 && yearNum <= 2025) {
      groupKey = "2021-2025";
    } else if (yearNum >= 2010 && yearNum <= 2020) {
      groupKey = "2010-2020";
    } else if (yearNum >= 1999 && yearNum <= 2009) {
      groupKey = "1999-2009";
    } else {
      groupKey = perf.year;
    }
    
    if (!acc[groupKey]) acc[groupKey] = [];
    acc[groupKey].push(perf);
    return acc;
  }, {});

  // Custom sort to handle year ranges
  const years = Object.keys(groupedPerformances).sort((a, b) => {
    const getFirstYear = (key) => {
      if (key.includes('-')) {
        return parseInt(key.split('-')[1]); // Get the end year for ranges (2025, 2020, 2009)
      }
      return parseInt(key);
    };
    return getFirstYear(b) - getFirstYear(a);
  });

  const handleYearToggle = (year) => {
    setExpandedYear(expandedYear === year ? null : year);
  };

  return (
    <section id="live" className="section" style={{ background: "#0A0A0A" }} data-testid="live-section">
      <div className="container">
        <h2 className="section-title animate-fadeInUp">Live</h2>
        <p className="text-zinc-400 mb-8 max-w-2xl">
          Apparizioni televisive, performance dal vivo e collaborazioni internazionali
        </p>

        <PhotoSlider 
          photos={livePhotos}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          onPrev={prevSlide}
          onNext={nextSlide}
        />
        
        {/* Grouped by Year */}
        <div className="space-y-2" data-testid="live-list">
          {years.map((year) => (
            <YearAccordion
              key={year}
              year={year}
              events={groupedPerformances[year]}
              isExpanded={expandedYear === year}
              onToggle={() => handleYearToggle(year)}
              onEventClick={() => setShowCsfModal(true)}
            />
          ))}
        </div>

        <div className="mt-12 p-6 border border-[#D4AF37]/30 bg-[#D4AF37]/5">
          <p className="text-sm tracking-widest uppercase text-[#D4AF37] mb-2">Booking & Collaborazioni</p>
          <p className="text-zinc-400 mb-3">
            Per richieste di booking, interviste o collaborazioni:
          </p>
          <a 
            href="mailto:strikethehead@gmail.com" 
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-white transition-colors duration-300 font-bold"
          >
            <span>📧</span>
            <span>strikethehead@gmail.com</span>
          </a>
        </div>
      </div>

      <CsfCalendarModal 
        isOpen={showCsfModal}
        onClose={() => setShowCsfModal(false)}
        imageUrl={csfCalendarImage}
      />
    </section>
  );
};

// Interviews Section
const InterviewsSection = () => {
  const interviews = [
    {
      year: "2026",
      title: "Intervista Analogica",
      description: "Strike the Head: \"Più poeti, meno influencer. Il rap è una missione di vita.\"",
      url: "https://www.nootempo.net/intervista-analogica-strike-the-head-piu-poeti-meno-influencer-il-rap-e-una-missione-di-vita/",
      source: "Nootempo"
    },
    {
      year: "2024",
      title: "Podcast / Intervista",
      description: "Strike The Head - The Block is Hot",
      url: "https://www.hotblockradio.it/podcastfilter/intervista-strike/?cn-reloaded=1",
      source: "Hot Block Radio"
    },
    {
      year: "2023",
      title: "Exxtra Special Interview",
      description: "Strike The Head racconta il suo album \"Diamanti Grezzi\"",
      url: "https://www.nootempo.net/exxtra-special-interview-strike-the-head-racconta-il-suo-album-diamanti-grezzi-a-cura-di-valentina-sertini/",
      source: "Nootempo"
    },
    {
      year: "2015",
      title: "Intervista su MANDU MAGAZINE",
      description: "Intervista numero 2",
      url: "https://mandu-magazine.tumblr.com/post/115320345126/salve-a-tutti-siamo-tornati-con-il-secondo-numero",
      source: "Mandu Magazine"
    },
    {
      year: "2011",
      title: "Recensione One Day Making",
      description: "Coolkitz & Strike The Head - One Day Making",
      url: "https://www.rapmaniacz.com/coolkitz-strike-the-head-one-day-making/",
      source: "Rapmaniacz"
    },
    {
      year: "2007",
      title: "Recensione Prima di Dormire",
      description: "Prima di dormire, opera prima per Strike The Head",
      url: "https://www.lastampa.it/blogs/2007/05/28/news/prima_di_dormire_opera_primaper_strike_the_head-2793374/",
      source: "La Stampa"
    },
    {
      year: "2007",
      title: "Recensione Prima di Dormire",
      description: "Strike The Head - Prima di dormire",
      url: "https://www.rapmaniacz.com/strike-the-head-prima-di-dormire/",
      source: "Rapmaniacz"
    }
  ];

  return (
    <section id="interviste" className="section" style={{ background: "#0A0A0A" }} data-testid="interviews-section">
      <div className="container">
        <h2 className="section-title animate-fadeInUp">Interviste</h2>
        
        <div className="space-y-6" data-testid="interviews-list">
          {interviews.map((interview) => (
            <a
              key={`interview-${interview.year}-${interview.source}`}
              href={interview.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 border border-white/5 hover:border-[#D4AF37]/50 bg-[#050505] transition-all duration-300 hover:translate-x-2 animate-fadeInUp"
              data-testid={`interview-${interview.year}-${interview.source}`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <span className="text-[#D4AF37] font-bold text-2xl md:w-20">{interview.year}</span>
                <div className="flex-1">
                  <p className="text-xs tracking-widest uppercase text-zinc-500 mb-1">{interview.source}</p>
                  <h3 className="font-heading text-xl md:text-2xl uppercase mb-2">{interview.title}</h3>
                  <p className="text-zinc-400">{interview.description}</p>
                </div>
                <ExternalLink size={20} className="text-zinc-500 hidden md:block" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const CollaborationsSection = () => {
  const [expandedYear, setExpandedYear] = useState(null);

  return (
    <section id="collaborazioni" className="section" style={{ background: "#050505" }} data-testid="collaborations-section">
      <div className="container">
        <h2 className="section-title animate-fadeInUp">Collaborazioni</h2>
        <p className="text-zinc-400 mb-8 max-w-2xl">
          Oltre 20 anni di collaborazioni internazionali con artisti da Italia, Galles, Polonia, Spagna, Francia, Indonesia, Colombia, Ungheria, Romania e Corea del Sud.
        </p>
        
        <div className="space-y-2" data-testid="collaborations-list">
          {collabYears.map((year) => {
            const items = getCollabItems(year);
            return (
              <div key={year} className="border border-white/5 hover:border-[#D4AF37]/30 transition-colors duration-300">
                <button
                  onClick={() => setExpandedYear(expandedYear === year ? null : year)}
                  className="w-full flex items-center justify-between p-4 text-left"
                  data-testid={`collab-year-${year}`}
                >
                  <span className="text-[#D4AF37] font-bold text-xl">{year}</span>
                  <span className="text-zinc-500 text-sm">{items.length} {items.length === 1 ? 'collaborazione' : 'collaborazioni'}</span>
                </button>
                {expandedYear === year && (
                  <div className="px-4 pb-4 flex flex-wrap gap-4">
                    {items.map((collab, index) => (
                      <div key={`collab-${year}-${index}`} className="relative w-28 sm:w-32" data-testid={`collab-item-${year}-${index}`}>
                        {collab.flag && (
                          <img
                            src={`https://flagcdn.com/w40/${collab.flag}.png`}
                            alt={collab.country}
                            title={collab.country}
                            className="absolute top-1.5 right-1.5 z-10 w-6 h-auto shadow-md border border-black/40"
                            data-testid={`collab-flag-${year}-${index}`}
                          />
                        )}
                        {collab.cover ? (
                          <img 
                            src={collab.cover} 
                            alt={collab.title}
                            className="w-full aspect-square object-cover border border-white/10"
                          />
                        ) : (
                          <div className="w-full aspect-square border border-white/10 bg-white/[0.03]" data-testid={`collab-placeholder-${year}-${index}`} />
                        )}
                        <p className="text-zinc-400 text-xs mt-2 leading-snug">{collab.title}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Footer Section
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer" data-testid="footer">
      <div className="container">
        <h2 className="font-heading text-4xl md:text-5xl uppercase mb-8">
          {artistName}
        </h2>
        
        <div className="flex justify-center gap-4 mb-8" data-testid="social-links">
          <a 
            href={socialInstagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link"
            data-testid="footer-instagram"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <a 
            href={socialYoutube} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link"
            data-testid="footer-youtube"
            aria-label="YouTube"
          >
            <Youtube size={20} />
          </a>
          <a 
            href={socialSpotify} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link"
            data-testid="footer-spotify"
            aria-label="Spotify"
          >
            <Music2 size={20} />
          </a>
          <a 
            href={socialFacebook} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-link"
            data-testid="footer-facebook"
            aria-label="Facebook"
          >
            <Facebook size={20} />
          </a>
        </div>

        <p className="text-sm text-zinc-500">
          © {currentYear} STRIKE THE HEAD. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

// Main App
function App() {
  return (
    <div className="App" data-testid="app-container">
      <div className="grain-overlay" />
      <Navbar />
      <HeroSection />
      <NewAlbumSection />
      <VideoSection />
      <BioSection />
      <DiscographySection />
      <LiveSection />
      <InterviewsSection />
      <CollaborationsSection />
      <Footer />
    </div>
  );
}

export default App;
