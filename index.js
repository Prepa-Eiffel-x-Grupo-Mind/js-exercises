function start() {
    const exercises = [
        'change color of body',
        'make the input always update the h1',
        'complete the calculator',
        'make the background always be a random color',
        'create a list of contacts',
        'make a todo list',
        'display data provided from an API',
        'display a picture from an API',
    ];
    const listDocument = document.querySelector('body > #exercises');
    exercises.forEach((exercise, index) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `exercise-${index+1}`;
        a.innerHTML = exercise;
        li.appendChild(a);
        listDocument.append(li);
    })

}