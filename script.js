let r = Math.floor(Math.random() * 256);
let g = Math.floor(Math.random() * 256);
let b = Math.floor(Math.random() * 256);
let rgb = `rgb(${r}, ${g}, ${b})`;
document.body.style.backgroundColor = rgb

let auta = ["Ferrari 488", "Lamborghini Huracan", "Porsche 911", "McLaren 720S", "Bugatti Chiron", "Pagani Zonda", "Aston Martin Valkyrie", "Koenigsegg Jesko"];
let opisy = ["Ferrari 488 to supersamochód z silnikiem V8 biturbo osiągający ponad 700 KM.", "Lamborghini Huracan to agresywne auto V10 z napędem na 4 koła i 0-100 km/h w 2.9s.", "Porsche 911 to ikona z silnikiem z tyłu, mieszanka sportu i codziennego użytku.", "McLaren 720S to hypercar z 720 KM i drzwiami motylkowymi.", "Bugatti Chiron to najszybsze auto produkcyjne świata z 1500 KM i prędkością ponad 490 km/h.", "Pagani Zonda to egzotyczne hypercar z silnikiem V12 AMG ręcznie budowane we Włoszech.", "Aston Martin Valkyrie to hybrydowy bolid drogowy z 1160 KM stworzony z Red Bull Racing.", "Koenigsegg Jesko to szwedzki hypercar z 1600 KM na bioetanolu i rekordowym momentem obrotowym."];
let ciekawostki = ["Porsche 919 Hybrid wygrało 24h Le Mans 3 razy z rzędu (2015-2017).", "Ford GT pokonało Ferrari na torze Daytona w 1966 roku.", "McLaren F1 ustanowiło rekord prędkości 372 km/h w 1998 roku.", "Bugatti Veyron Super Sport pobiło rekord Guinnessa w 2010 roku.", "Ferrari 250 GTO jest najdroższym samochodem - $70 milionów.", "Lamborghini Huracan STO dominuje w wyścigach GT3.", "Koenigsegg Agera RS pobiło 7 rekordów prędkości w 24h.", "Pagani Huayra BC wygrało GT Series w Abu Dhabi."];

function pokazCiekawostke() {
    let los = Math.floor(Math.random() * ciekawostki.length);
    document.getElementById("ciekawostka").innerHTML = ciekawostki[los];
}

function pokazKarty() {
    let kontener = document.getElementById("kontener");
    kontener.innerHTML = "";
    
    for(let i = 0; i < auta.length; i++) {
        kontener.innerHTML += '<div class="karta widoczna" data-tytul="'+auta[i]+'"><h3>'+auta[i]+'</h3><p>'+opisy[i]+'</p></div>';
    }
}

function filtruj() {
    let tekst = document.getElementById("szukaj").value.toLowerCase();
    let karty = document.getElementsByClassName("karta");
    
    for(let i = 0; i < karty.length; i++) {
        let tytul = karty[i].getAttribute("data-tytul").toLowerCase();
        
        if(tekst === "" || tytul.includes(tekst)) {
            karty[i].style.display = "inline-block";
            karty[i].className = "karta widoczna";
        } else {
            karty[i].style.display = "none";
            karty[i].className = "karta";
        }
    }
}

function zaloguj() {
    let login = document.getElementById("login-input").value;
    if(login.trim() === "") {
        alert("Wpisz login!");
        return;
    }
    document.getElementById("login-form").style.display = "none";
    document.getElementById("witaj").innerHTML = "Witaj " + login + "!";
    document.getElementById("witaj").style.display = "block";
}

window.onload = function() {
    pokazCiekawostke();
    pokazKarty();
    document.getElementById("zaloguj").onclick = zaloguj;
    document.getElementById("szukaj").oninput = filtruj;
};