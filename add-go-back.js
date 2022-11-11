function addGoBack() {
    const a = document.createElement('a');
    a.href = '/'
    a.innerHTML = '<- Go back'
    document.body.appendChild(a)
}