document.getElementById('loadWeather').addEventListener('click', function (e) {
    e.preventDefault();
    let weatherInfo = document.getElementById('weatherInfo'); 
    weatherInfo.innerText = 'carregando previsão';
    const name = document.getElementById('inputname').value;
    const  lat = document.getElementById('imputlatidute').value; 
    const  lon = document.getElementById('inputlongitude').value;
    const  apikey = 'f087e054068ae0352d06a122a524c673'
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric`;

    fetch(url) 
    .then(response => {
        return response.json();
    })
    .then(data => {
      weatherInfo.innerHTML = `

 <h3>📍 Previsão do Tempo em ${data.name}</h3>
🌡️ Temperatura: ${data.main.temp}°C <br>
💧 Umidade: ${data.main.humidity}% <br>
📈 Pressão: ${data.main.pressure} hPa
     
`;
        
        
    });
}); 