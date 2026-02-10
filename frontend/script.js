async function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("result");

  try {
    const response = await fetch(`http://localhost:5000/weather/${city}`);
    const data = await response.json();

    if (data.temp) {
      result.innerText = `${data.city}: ${data.temp}°C (${data.desc})`;
    } else {
      result.innerText = "City not found";
    }
  } catch (error) {
    result.innerText = "Error fetching data";
  }
}
