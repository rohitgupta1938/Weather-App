const API_KEY = "14c808077966ec76ee4886de9f30a401";

const searchBtn = document.querySelector(".search-btn");
const cityInput = document.querySelector(".city-input");

const tempElement = document.getElementById("temp");
const unitElement = document.getElementById("unit");
const weatherIcon = document.querySelector(".weather-icon");
const weatherDesc = document.querySelector(".weather-description");
const DateEl = document.querySelectorAll(".detail-box span")[0];
const humidityEl = document.querySelectorAll(".detail-box span")[1];
const windEl = document.querySelectorAll(".detail-box span")[2];
const pressureEl = document.querySelectorAll(".detail-box span")[3];

let isCelsius = true;
let currentTempCelsius = 0;

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }


  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log(data);
    updateWeatherUI(data);
    
  } catch (error) {
    alert(error.message);
  }
});

function updateWeatherUI(data) {
  const temp = data.main.temp;
  currentTempCelsius = temp;
  isCelsius = true;

  tempElement.textContent = `${data.name},${data.sys.country} ${temp.toFixed(
    1
  )}`;
  unitElement.textContent = "C";

  weatherDesc.textContent = data.weather[0].description;
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  humidityEl.textContent = `${data.main.humidity}%`;
  windEl.textContent = `${data.wind.speed} m/s`;
  pressureEl.textContent = `${data.main.pressure} hPa`;
  DateEl.textContent = `${dateUpadte()}`;
}

function toggleUnit() {
  if (isCelsius) {
    const tempF = (currentTempCelsius * 9) / 5 + 32;
    tempElement.textContent = tempF.toFixed(1);
    unitElement.textContent = "F";
    isCelsius = false;
  } else {
    tempElement.textContent = currentTempCelsius.toFixed(1);
    unitElement.textContent = "C";
    isCelsius = true;
  }
}
function dateUpadte() {
  const today = new Date();

  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();

  const formatted = `${day}/${month}/${year}`;
  return formatted;
}
