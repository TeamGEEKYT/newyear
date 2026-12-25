(function() {

let currentTime = {
    second: new Date().getSeconds(),
    minute: new Date().getMinutes(),
    hour: new Date().getHours(),
    day: new Date().getDate(),
    month: new Date().getMonth(),
    year: new Date().getFullYear()
}

let i = 1

document.getElementById("audio").addEventListener("click", function() {this.remove()})

function loop() {
    if (document.getElementById("loading"))
        document.getElementById("loading").remove()

    if (!document.getElementById("audio"))
        document.querySelector("audio").src = i+".mp3"

    if (new Date().getFullYear()==2027) {
        document.getElementById("timer").innerHTML = "It is 2027. <strong>Happy new year!</strong><br>During January, this website will be updated for 2028 countdown."
        return
    }

    let yes = Date.now()
    let y2027 = new Date(2027, 0, 1)

    let durLeft = y2027-yes
    durLeft /= 1000
    durLeft = Math.floor(durLeft)

    let timeLeft = [0,0,0,0]
    let timeLeftStr = ["","","",""]

    timeLeft[0] = Math.floor(durLeft/86400)
    durLeft = durLeft % 86400

    timeLeft[1] = Math.floor(durLeft/3600)
    durLeft = durLeft % 3600

    timeLeft[2] = Math.floor(durLeft/60)
    durLeft = durLeft % 60

    timeLeft[3] = Math.floor(durLeft)

    for (let i=0; i<4; i++) {
        timeLeftStr[i] = String(timeLeft[i])
        if (i!=0&&timeLeft[i]<=9)
            timeLeftStr[i] = "0"+timeLeftStr[i]
    }

    document.getElementById("timer").innerText = "00"+timeLeftStr[0]+":"+timeLeftStr[1]+":"+timeLeftStr[2]+":"+timeLeftStr[3]
}

setInterval(loop, 1000)

})()