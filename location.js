const apikey="d8bd51af639e8dfbf6b710d365e9b9c8";

const form=document.querySelector("#enter");
const inp=document.querySelector("#input");
async function getdata(city) {
    console.log("Getting the data");
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response= await fetch(url);
    const data=await response.json();
    if (!response.ok) {
    alert("City not found");
    return;
  }
  console.log("city found",city);
  document.getElementById("weather").innerHTML = `
      <h2>Weather in ${data.name}</h2>
      <p> Temperature: ${data.main.temp} °C</p>
      <p>Condition: ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
    `;
}
    
form.addEventListener("submit",function(e){
e.preventDefault();
const city= inp.value.trim();
if(city!="")
{
getdata(city);
}
    else{
        alert("Please enter a city name!");
  }

    
})


