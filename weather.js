var map = L.map('map').setView([14.1564, 120.2456], 13); //default map vie on global map.
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
}).addTo(map);

var currentMarker = L.marker([14.1564, 120.2456]).addTo(map) //default pin point on global map.
    .bindPopup('Hello! Search for location.')
    .openPopup();

function searchLocation() { //process the searched location.
    const location = document.getElementById('searchValue').value; //get the search location
    const apiKey = "e6d43aeaebdc78d0ddaa9385a9da1506"; //api key, get from the https://openweathermap.org/img/
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`; //api request 

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {

            if(data.cod !== 200){
                alert("No results found!"); //if failed, it alert the user.
                return;
            }

            //if success, gets specific data.
            const cityName = data.name;
            const country = data.sys.country;
            const temp = data.main.temp;
            const weather = data.weather[0].description;
            const icon = data.weather[0].icon;

            //display it on UI using innerHTML
            const detailsDiv = document.getElementById('details');
            detailsDiv.innerHTML = `
                <img class="detail-img" src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${weather}"> 
                <div class="details-text">
                    <h3 class="detail-header">${cityName}, ${country}</h3>
                    <div class="details-temp-cond">
                        <p class="detail-temperature">Temperature: ${temp}°C</p>
                        <p class="detail-condition">Condition: ${weather}</p>
                    </div>
                </div>
            `;

            //collects lat and lon data for map.
            const lat = data.coord.lat;
            const lon = data.coord.lon;
            map.setView([lat, lon], 13);

            if(currentMarker){
                map.removeLayer(currentMarker); //removes the current market once new location has searched
            }

            currentMarker = L.marker([lat, lon]).addTo(map) //display the new location on global map.
                .bindPopup(`${cityName}, ${country}`)
                .openPopup();

            getForecast(location, apiKey); //pass the data to get the six days forecast.
        })
        .catch(error => console.log(error.message));
}

function getForecast(location, apiKey) { //process and displays the six days forecast.
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${location}&units=metric&appid=${apiKey}`; //api request

    fetch(forecastUrl)//fetch the request
        .then(response => response.json())
        .then(data => {

            if(data.cod !== "200"){
                console.log("Forecast not available"); //display in console if failed.
                return;
            }

            const forecastDiv = document.getElementById('six-days-forecast');
            forecastDiv.innerHTML = ""; 

            const dailyData = {}; //stores forecast
            data.list.forEach(item => { //get 6 days from the search location.
                const date = item.dt_txt.split(" ")[0];
                if (!dailyData[date]) dailyData[date] = item;
            });

            Object.values(dailyData).slice(0, 6).forEach(day => { //get the weather information of collected six days for forecasting.
                const date = new Date(day.dt * 1000).toLocaleDateString();
                const temp = day.main.temp;
                const weather = day.weather[0].description;
                const icon = day.weather[0].icon;

                //display all collected 6 days forecast in UI using innerHTML
                forecastDiv.innerHTML += `
                    <div class="forecast-day">
                        <p>${date}</p>
                        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${weather}">
                        <p>Temp: ${temp}°C</p>
                        <p>${weather}</p>
                    </div>
                `;
            });
        })
        .catch(error => console.log(error.message));
}

