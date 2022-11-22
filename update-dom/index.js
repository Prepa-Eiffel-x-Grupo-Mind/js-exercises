function start() {
    const input = document.querySelector('input');
    input.addEventListener('change', onChange);
}

function onChange(event) {
    event.preventDefault();
    console.log(event.target.value)
}