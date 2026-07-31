let score = 0;

const increment = document.querySelector('#increment');
const decrement = document.querySelector('#decrement');
const resetbtn = document.querySelector('#reset');
const display = document.getElementById('display');

increment.addEventListener('click', () => { 
    score++;
    display.textContent = `Score: ${score}`;
});

decrement.addEventListener('click', () => { 
    score--;
    display.textContent = `Score: ${score}`;
});

resetbtn.addEventListener('click', () => {
    score = 0;
    display.textContent = `Score: ${score}`;
});
