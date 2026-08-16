let timebox =document.getElementsByClassName('Timeboxes');
let dateElement =document.getElementsByClassName('date');
let cityElement = document.getElementById('city');
let citySelect = document.getElementById('city-select');

citySelect.addEventListener('change', () => {
  const city = citySelect.value;
  const country = citySelect.options[citySelect.selectedIndex].dataset.country;
  fetchPrayerTimes(city, country);
});

function fetchPrayerTimes(city, country) {
  axios.get( `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=1`)
    .then(response => {


    const timings = response.data.data.timings;
    const prayerTimes = {
      Fajr: timings.Fajr,
      Dhuhr: timings.Dhuhr,
        Asr: timings.Asr,
        Maghrib: timings.Maghrib,
        Isha: timings.Isha
    };
    let result = '';
    for(let key in prayerTimes){
        result +=   `<div class="timebox">
                        <div class="timebox-header">${key}</div>
                        <div class="timebox-time" id="${key.toLowerCase()}-time">${prayerTimes[key]}</div>
                   </div> `;
    }
    timebox[0].innerHTML = result;


    const date = response.data.data.date.readable;
    dateElement[0].textContent = date;


    // const cityy = response.data.data.meta.timezone;
    cityElement.textContent = city;

    console.log(response.data);
  })
  .catch(error => {
    console.error('Error fetching prayer times:', error);
  });

}





