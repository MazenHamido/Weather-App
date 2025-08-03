const SearchInput = document.querySelector('#findLocation');

SearchInput.addEventListener("input", function(e) {
    getWeather(e.target.value);
});

async function getWeather(cityname) {
    if (cityname.length > 2) {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?q=${cityname}&days=3&key=62162d74ff324b0caaa22640240912`);
        let data = await response.json();
        displayData(data);
    }
}

function displayData(data) {
    let cartona = '';
    let dataArr = data.forecast.forecastday;

    for (let i = 0; i < dataArr.length; i++) {
        let date = new Date(dataArr[i].date);
        let dayNum = date.getDate();
        let dayFullName = date.toLocaleString('en-us', { weekday: 'long' });
        let monthName = date.toLocaleString('en-us', { month: 'long' });

        cartona += `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="forecast-card p-4 rounded-3 ${i == 1 ? 'bg-custom-two' : 'bg-custom'} text-white h-100">
                <div class="d-flex ${i == 0 ? 'justify-content-between' : 'justify-content-center'} mb-2">
                    <div>${dayFullName}</div>
                    <div>${i == 0 ? dayNum + ' ' + monthName : ''}</div>
                </div>

                <div>${i == 0 ? data.location.name : ''}</div>

                <div class="d-flex flex-column ${i == 0 ? 'align-items-start' : 'align-items-center'}">
                    <div class="fs-1 ${i == 0 ? '' : 'order-2'}">
                        <span>${dataArr[i].day.maxtemp_c}</span><sup>o</sup>C
                    </div>

                    <div class="fs-5 ${i == 0 ? 'd-none' : 'd-block order-2'}">
                        <span>${i == 0 ? '' : dataArr[i].day.mintemp_c}</span><sup>o</sup>C
                    </div>

                    <div class="${i == 0 ? '' : 'order-1'}">
                        <img src="https:${dataArr[i].day.condition.icon}" alt="" class="w-100">
                    </div>

                    <div class="text-primary order-3">${dataArr[i].day.condition.text}</div>
                </div>

                ${i == 0 ? `
                    <img src="./images/icon-umberella@2x.png" class="w-20 me-1" alt="">
                    <span>${data.current.humidity}%</span>

                    <img src="./images/icon-wind@2x.png" class="w-20 me-1" alt="">
                    <span>${data.current.wind_kph}km/h</span>

                    <img src="./images/icon-compass@2x.png" class="w-20 me-1" alt="">
                    <span>${data.current.wind_dir}</span>
                ` : ''}
            </div>
        </div>
        `;
    }

    document.getElementById('row-data').innerHTML = cartona;
}

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
        let lat = position.coords.latitude;
        let lon = position.coords.longitude;
        getWeather(`${lat},${lon}`);
    });
}
