let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let weatherIcon = document.getElementById("weatherIcon");
let description = document.getElementById("description");

let apikey = "b5dd14ca9ddf337ec24e4ab7ba445638";

searchBtn.addEventListener("click", function () {

    let city = cityInput.value;

    let url = "https://api.openweathermap.org/data/2.5/weather?q="
            + city
            + "&appid="
            + apikey
            + "&units=metric";

    fetch(url)
    .then(function(response){
        return response.json();
    })
    .then(function(data){

        console.log(data);
         if (data.cod == 404) {
            cityName.innerHTML = "City Not Found";
            temperature.innerHTML = "";
            description.innerHTML = "";
            weatherIcon.src = "";
            weatherIcon.style.display = "none";
            return;
        }
        cityName.innerHTML = data.name;
        temperature.innerHTML = data.main.temp + "°C";
        description.innerHTML = data.weather[0].main;

        let icon = data.weather[0].icon;
        weatherIcon.src = "https://openweathermap.org/img/wn/" + icon + "@2x.png";
    });

});