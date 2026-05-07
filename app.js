
const temp = document.getElementById('temp')
const place = document.getElementById('location')
const humidity = document.getElementById('humidity')
const windSpeed = document.getElementById("wind-speed")
const searchButton = document.getElementById("search-button")
const inputField = document.getElementById("input-location")
const weatherImage = document.getElementById("weather-image")
const error = document.getElementById("error")
searchButton.addEventListener(`click`, function(){
    const inputValue = inputField.value;
    //console.log(inputValue)

    city = inputValue
    api_call = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${CONFIG.API_KEY}`

    fetch(api_call)
    .then(response =>response.json())
    .then(data => {
        // console.log(data);
        // console.log(data.main.temp)
        // console.log(data.weather[0].description)
        if(Number(data.cod) === 200){
            temp.innerText = Math.round(data.main.temp -  273.15) + "°c"
            place.innerText = data.name
            humidity.innerText = data.main.humidity + "%"
            windSpeed.innerText = Math.round(data.wind.speed * 3.6)+ "km/h"
            weatherImage.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
            console.log(data.cod, typeof data.cod)
            error.innerText = null
        }else{
            error.innerText ="Error enter valid city"
            console.log(data.cod, typeof data.cod)
        }
        


    })
    .catch(error => {
        console.error(error);

    });
})





