const apiKey = "ecb7a0228f154946bbf141128261802";

function getWeather() {
  const location = document.getElementById("locationInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (location === "") {
    resultDiv.innerHTML = "❌ Please enter a location";
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;


  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        resultDiv.innerHTML = "❌ Location not found";
      } else {
        const temp = data.current.temp_c;
        const condition = data.current.condition.text;
        const city = data.location.name;
        const country = data.location.country;

        resultDiv.innerHTML = `
          🌍 <strong>${city}, ${country}</strong><br>
          🌡️ Temperature: <strong>${temp}°C</strong><br>
          ☁️ Condition: <strong>${condition}</strong>
        `;
      }
    })
    .catch(error => {
      resultDiv.innerHTML = "⚠️ Error fetching data";
      console.error(error);
    });
}
