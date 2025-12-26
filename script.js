async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) return;

    const loader = document.getElementById('loader');
    const result = document.getElementById('weatherResult');
    
    loader.style.display = 'block';
    result.style.display = 'none';

    try {
        // 1. Գեոկոդավորում (առանց բանալու)
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results) {
            alert("Տեղանքը չգտնվեց: Փորձեք գրել լատինատառ (օր. Kurdun)");
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        // 2. Եղանակի ստացում (առանց բանալու)
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const res = await fetch(weatherUrl);
        const data = await res.json();

        updateUI(data.current_weather, name);
    } catch (error) {
        alert("Կապի սխալ առաջացավ");
    } finally {
        loader.style.display = 'none';
    }
}

function updateUI(weather, cityName) {
    document.getElementById('weatherResult').style.display = 'block';
    document.getElementById('cityName').innerText = cityName;
    document.getElementById('temp').innerText = Math.round(weather.temperature) + "°C";

    const code = weather.weathercode;
    let desc = "Պարզ երկինք";
    let icon = "sun";
    let videoId = "5qap5aO4i9A"; // Լոֆայ երաժշտություն (Default)

    // Եղանակի տրամաբանություն և YouTube վիդեոներ
    if (code >= 1 && code <= 3) {
        desc = "Ամպամած";
        icon = "cloud";
        videoId = "pW9unZ7_v_g"; // Chill/Classical
    } else if (code >= 51 && code <= 67) {
        desc = "Անձրև";
        icon = "rain";
        videoId = "lP2678baGoU"; // Rain/Jazz/Classical
    } else if (code >= 80 && code <= 99) {
        desc = "Ամպրոպ";
        icon = "storm";
        videoId = "A_mGZ_SAsmU"; // Rock/Epic
    } else if (code === 0) {
        desc = "Արևոտ";
        icon = "sun";
        videoId = "S6fNBeI07Fw"; // Happy/Upbeat
    }

    document.getElementById('description').innerText = desc;
    document.getElementById('weatherIcon').src = `https://img.icons8.com/fluency/96/000000/${icon}.png`;
    
    // YouTube վիդեոյի տեղադրում
    document.getElementById('video-container').innerHTML = 
        `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=0" allow="autoplay"></iframe>`;
}