


document.getElementById("submitBtn").addEventListener('click', function (){
    let lon = document.getElementById("lon").value
    let lat = document.getElementById("lat").value

    fetch(`http://www.7timer.info/bin/api.pl?lon=${lon}&lat=${lat}&product=astro&output=json`)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        let cloudCover = data.dataseries[0].cloudcover
        console.log(`Cloud Cover = ${cloudCover}`)

        switch(cloudCover){
            case 1:
            case 2:
                document.getElementById("report").innerHTML = "Weather is clear"
                // document.getElementById("weatherImg").src =
                break
            case 3:
            case 4:
            case 5:
                document.getElementById("report").innerHTML = "Partly Cloudy"
                break
            case 6:
            case 7:
            case 8:
                document.getElementById("report").innerHTML = "Occasional showers"
                break
            case 9:
                document.getElementById("report").innerHTML = "Very cloudy"
                break
        }
    })

})