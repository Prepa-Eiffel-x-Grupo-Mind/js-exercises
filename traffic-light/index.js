function start() {
    const millisecondsInSecond = 1000;
    const delayTime = 2 * millisecondsInSecond;
    setInterval(startAutomaticLight, delayTime);
}

function startAutomaticLight() {
    // gets the light from html document
    const light = document.querySelector('.light')
    const [, secondClass] = light.classList
    let lightState = secondClass;
    if (!lightState) {
        lightState = 'go';
    }
    else if (lightState == 'go') {
        lightState = 'warn';
    }
    else if (lightState == 'warn') {
        lightState = 'stop';
    }
    else if (lightState == 'stop') {
        lightState = 'go'
    }
    console.log(lightState)

    light.className = 'light ' + lightState;
}