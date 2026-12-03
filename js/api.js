
const API_URL = "https://api.open-meteo.com/v1/forecast?latitude=-34.6037&longitude=-58.3816&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&timezone=America%2FArgentina%2FBuenos_Aires";

async function obtenerClima() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener el clima.");
        }

        const datos = await respuesta.json();

        const temperatura = datos.current.temperature_2m;
        const codigoClima = datos.current.weather_code;

        let descripcion = "";
        let icono = "";

        if (codigoClima === 0) {
            descripcion = "Despejado";
            icono = "☀️";
        } else if ([1, 2, 3].includes(codigoClima)) {
            descripcion = "Parcialmente nublado";
            icono = "⛅";
        } else if ([45, 48].includes(codigoClima)) {
            descripcion = "Niebla";
            icono = "🌫️";
        } else if ([51, 53, 55, 56, 57].includes(codigoClima)) {
            descripcion = "Llovizna";
            icono = "🌧️";
        } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(codigoClima)) {
            descripcion = "Lluvia";
            icono = "🌧️";
        } else if ([71, 73, 75, 77, 85, 86].includes(codigoClima)) {
            descripcion = "Nieve";
            icono = "❄️";
        } else if ([95, 96, 99].includes(codigoClima)) {
            descripcion = "Tormenta";
            icono = "⛈️";
        } else {
            descripcion = "Clima no disponible";
            icono = "🌤️";
        }

        document.getElementById("weather-temperature").textContent =
            `${Math.round(temperatura)} °C`;

        document.getElementById("weather-description").textContent =
            descripcion;

        document.getElementById("weather-icon").textContent = icono;

    } catch (error) {
        console.error("Error al consultar el clima:", error);
    
        document.getElementById("weather-temperature").textContent = "-- °C";
        document.getElementById("weather-description").textContent =
            "No se pudo cargar el clima.";
        document.getElementById("weather-icon").textContent = "🌤️";
    }
}

obtenerClima();

