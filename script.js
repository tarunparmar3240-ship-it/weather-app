//==============Access Element=================
const inputCity = document.querySelector("#search-box")
const City = document.querySelector("#cityName");
const tempreture = document.querySelector("#temp")
const button = document.querySelector("button")
const Error = document.querySelector("#error");
const Message = document.querySelector("#message");
const humidity = document.querySelector("#humidity");
const Wind = document.querySelector("#wind");
const Weather = document.querySelector("#weather");
const weatherIcons = document.querySelector("#weathericon");
const weatherDetails = document.querySelector(".weather-details")
 

button.addEventListener("click" , async (event) => {
    event.preventDefault();
    const city = getcity();
    const data = await weatherFetch(city);
    updateUI(data);
});


// ================= Fetch Api =================

async function weatherFetch(City) {
    const apiKeys = "a390bb00a6156e1be10e3da3fb52c5f8";
    
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${apiKeys}&units=metric`;
    
    const response = await fetch(URL);

    if(!response.ok) {
        throw new Error("City is Not Found")
    }

    // console.log(response);
    const data = await response.json();
    return data;
    // console.log(data);
};


inputCity.addEventListener("keydown" , (e) => {
    if(e.key === "Enter") {
        e.preventDefault();
        handelClick();
    }
})


// ================= Update UI =================
function updateUI(data) {
    City.innerText = inputCity.value;

    tempreture.innerText = "temp: " + data.main.temp + "°C";

    humidity.innerText = "Humidity :" + data.main.humidity + "%";

    Wind.innerText = "Wind :" + data.wind.speed + "Km/h";

    Weather.innerText = "Weather :" + data.weather[0].description;

    const iconCode = data.weather[0].icon;
    updateIcon(iconCode);
}

// ================= Main Control =================
async function handelClick() {
    const city = getcity();

    // const location = getcity();

    if(city === "") {
        showError("Enter a City Name");
        // cleanUI();
        return;
    }
    try{
        buttonDisable();
        const data = await weatherFetch(city);
        updateUI(data);
        Empty();
    }catch(error){
        console.log(error)
        showError("City is Not Found");
        cleanUI();
    }finally{
        buttonEnable();
    }
}


// ================= GET INPUT =================

function getcity() {
    return inputCity.value.trim();
};


// ================= Empty =================
function Empty() {
    inputCity.value = "";
};


// ================= Button Disable =================
function buttonDisable() {
    button.disabled = true;
};

// ================= Button Enable =================
function buttonEnable() {
    button.disabled = false;
};

// ================= Show Error =================
function showError() {
    Message.innerText = "Enter a City Name";
    setTimeout(() => {
        Message.innerText = "";
    }, 2000);
}




function updateIcon(iconCode) {
    const icons = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcons.src = icons;
    weatherIcons.style.display = "block";
    humidity.style.display = "block";
}


function cleanUI() {
    tempreture.innerText = "";
    Wind.style.display = "none";
    humidity.style.display = "none";
    Weather.style.display = "none";
    City.innerText = "";
    weatherIcons.style.display = "none";
}


button.addEventListener("click" , (handelClick));

