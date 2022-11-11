function start() {
    const millisecondsInSecond = 1000;
    const delayTime = 2 * millisecondsInSecond;
    setInterval(startAutomaticLight, delayTime);
}

function startAutomaticLight() {
    // gets the light from html document
    const light = document.querySelector('.light')
    const [,secondClass] = light.classList
    let lightState = secondClass;
    if (!lightState) {
        lightState = 'warn';
    }
    if (lightState == 'stop') {
        lightState = 'go';
    }
    if (lightState == 'warn') {
        lightState = 'stop';
    }
    if (lightState == 'go') {
        lightState = 'go'
    }
    light.className = 'light ' + lightState;
}