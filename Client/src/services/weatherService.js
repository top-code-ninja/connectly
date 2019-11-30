const weatherService = {
    loadWeather: function (city) {
        return fetch(`http://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=***REMOVED***`, {
            method: 'GET'
        })
            .then(res => res.json())
            .catch(err => console.error(err));
    }
}

export default weatherService;