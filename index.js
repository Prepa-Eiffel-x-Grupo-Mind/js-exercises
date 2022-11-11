
    const exercises = {
        'background-color': 'change color of body',
        'traffic-light': 'make an automatic traffic light',
        'random-color': 'background always be a random color',
        'title-page': 'change the title of the page',
        'update-dom': 'make the input always update the h1',
        'calculator': 'complete the calculator',
        'contacts': 'create a list of your contacts',
        'todo-list': 'make a todo list',
        'data-api': 'display data provided from an API',
        'image-api': 'display a picture from an API',
    };

function start() {
    const listDocument = document.querySelector('#exercises');
    Object.keys(exercises).forEach((exerciseId) => {
        const exercise = exercises[exerciseId];
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = exerciseId;
        a.innerHTML = exercise;
        li.appendChild(a);
        listDocument.append(li);
    })

}