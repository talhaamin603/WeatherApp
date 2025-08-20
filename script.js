
        
        const apiKey = "b3ae7d6c2396d3037a03a51cb772946a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchButton = document.querySelector("#search-button");
const searchInput = document.querySelector("#search-input");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    
    if(response.status !== 200) {
        
        document.querySelector(".error").style.display = "block"; // Show error message
        document.querySelector(".weather").style.display = "none"; // Hide weather details
    }else{
  const data = await response.json();
    console.log(data);

    if (data.cod === "404") {
        alert("City not found!");
        return;
    }

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // ✅ Icon selection moved inside function
    if (data.weather[0].main === "Clouds") {
        weatherIcon.src = "clouds.png";
    } else if (data.weather[0].main === "Clear") {
        weatherIcon.src = "clear.png";
    } else if (data.weather[0].main === "Rain") {
        weatherIcon.src = "rain.png";
    } else if (data.weather[0].main === "Drizzle") {
        weatherIcon.src = "drizzle.png";
    } else if (data.weather[0].main === "Mist") {
        weatherIcon.src = "mist.png";
    } else if (data.weather[0].main === "Snow") {
        weatherIcon.src = "snow.png";
    }
    document.querySelector(".weather").style.display = "block"; // Show weather details
     document.querySelector(".error").style.display = "none";   
}

   
    
}

searchButton.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city) {
        checkweather(city);
    }
});