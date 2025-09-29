const apiKey = "00d2946355face97ce03db9f65da4cf9";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('button');
const weatherIcon = document.querySelector('.weather-icon');
const error = document.querySelector('.error');

async function checkWeather(city){
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    
    if(searchBox.value == ""){
        error.style.display = "block";
        error.innerHTML = `Please Enter A City`;
    }

    if (response.status == 404) {
        error.style.display = "block";
        document.querySelector('.weather').style.display = "none";
    }

    else{
        var data = await response.json();    
    
        document.querySelector('.city').innerHTML = data.name;
        document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector('.humidity').innerHTML = data.main.humidity + `%`;
        document.querySelector('.wind').innerHTML = data.wind.speed + ` kmh`;
    
        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "images/clouds.png";
        }
        else if(data.weather[0] == "Clear"){
            weatherIcon.src = "images/clear.png";
        }
        else if(data.weather[0] == "Drizzle"){
            weatherIcon.src = "images/drizzle.png";
        }
        else if(data.weather[0] == "Mist"){
            weatherIcon.src = "images/mist.png";
        }
        else if(data.weather[0] == "Rain"){
            weatherIcon.src = "images/rain.png";
        }
        else if(data.weather[0] == "Snow"){
            weatherIcon.src = "images/snow.png";
        }

        document.querySelector('.weather').style.display = "block";
        error.style.display = "none";

    }
}

searchBtn.addEventListener('click', () => {
    checkWeather(searchBox.value);
});

