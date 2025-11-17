function recupererVille(){
    const villeInput = document.getElementById("villeInput")
    let resultatDiv=document.getElementById("resultat")
    villeInput.addEventListener("keydown",(event)=>{

        if(event.key==="Enter"){
            event.preventDefault();
            // document.body.classList.add("default-theme");

    const apikey="953babdc22b98386b8808ef437d0b10a"
    const ville=villeInput.value

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=${apikey}&units=metric&lang=fr`)
        .then(response => response.json())
        .then(data=>{
            console.log(data);

            let resultatLi=document.createElement("li")
            const temperature = data.main.temp;
            const humidite = data.main.humidity;
            const description = data.weather[0].description;
            const sunrise=new Date(data.sys.sunrise*1000).toLocaleTimeString();
            const sunset=new Date(data.sys.sunset*1000).toLocaleTimeString();
            const vent=data.wind.speed

        //Fonction pour changer le thème
    function appliquerTheme(type){
        body=document.body;
        body.classList.remove("default-theme","sunny", "rainy", "cloudy", "snowy", "stormy", "night");
        body.classList.add(type)
    }

            console.log(`Température à ${ville}:${data.main.temp}°C`);
    const meteo = data.weather[0].main.toLowerCase();

    if(meteo === "clear"){
        appliquerTheme("sunny");
    }
     else if(meteo === "clouds"){
        appliquerTheme("cloudy");
    }
    else if(meteo === "rain"|| meteo === "drizzlz"){
        appliquerTheme("rainy");
    }
    else if(meteo === "thunderstorm"){
        appliquerTheme("stormy");
    }
    else if(meteo === "snow"){
        appliquerTheme("snowy");
    }
     else{
        appliquerTheme("sunny");
    }
            resultatDiv.innerHTML=`
          <div class="card">
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Température à ${ville}:${data.main.temp}°C</p>
            <p>${description}</p>
            <p>Température: ${temperature}°C </p>
            <p>Humidité: ${humidite}%</p>
            <p>Vent: ${vent}</p>
            <p>Lever du soleil: ${sunrise}</p>
            <p>Coucher du soleil: ${sunset}</p>
          </div>
    `
    villeInput.value="";
        })
        .catch(error=>console.error("Erreur:",error));
    }
        });
        
    }

recupererVille()