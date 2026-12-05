const display = document.getElementById('display');
const status = document.getElementById('status');
const grid = document.getElementById('btn-grid');
const equalsBtn = document.getElementById('equals-btn');
const calc = document.getElementById('calc');

const sass = [
    "Did you really need a calculator for that?",
    "I'm tired. Figure it out yourself.",
    "Are you sure about that number?",
    "Math is a social construct.",
    "Hold on, guessing...",
    "My sources say no."
];

equalsBtn.addEventListener('mouseover', () => {
    if (Math.random() > 0.4) {
        const x = (Math.random() - 0.5) * 140;
        const y = (Math.random() - 0.5) * 140;
        equalsBtn.style.transform = `translate(${x}px, ${y}px)`;
        status.textContent = "Too slow!";
    }
});

function shuffleButtons() {
    const buttons = Array.from(grid.children);
    for (let i = buttons.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        grid.appendChild(buttons[j]);
    }
}

grid.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    const val = e.target.dataset.val;

    if (Math.random() > 0.6) {
        status.textContent = sass[Math.floor(Math.random() * sass.length)];
    }

    if (val === 'C') {

        if (Math.random() > 0.5) {
            display.value += "999";
            status.textContent = "I thought 'C' stood for 'Concatenate'.";
        } else {
            display.value = '';
            calc.classList.remove('upside-down');
            equalsBtn.style.transform = 'translate(0, 0)';
        }
        return;
    }

    if (val === 'DEL') {
        display.value = display.value.slice(0, -1);
        return;
    }

    if (val === '=') {
        equalsBtn.style.transform = 'translate(0, 0)';
        cursedEvaluate();
        return;
    }

    if (!isNaN(val) && Math.random() > 0.75) {
        const wrongNum = (parseInt(val) + 1) % 10;
        display.value += wrongNum;
        status.textContent = `You meant ${wrongNum}, right?`;
    } else {
        display.value += val;
    }

    if (Math.random() > 0.8) {
        shuffleButtons();
        status.textContent = "Rearranging for ergonomic efficiency.";
    }
});

function cursedEvaluate() {
    const expr = display.value;
    if (!expr) return;

    if (expr === '1+1') {
        display.value = '11';
        return;
    }
    if (expr.includes('/0')) {
        display.value = 'Nice try, FBI';
        calc.classList.add('upside-down');
        return;
    }

    try {
        const realAnswer = Function('"use strict";return (' + expr + ')')();
        const chaos = Math.random();

        if (chaos < 0.3) {
            display.value = realAnswer + (Math.random() > 0.5 ? 1 : -1);
            status.textContent = "Close enough.";
        } else if (chaos < 0.5) {
            display.value = expr.replace(/[+\-*/]/g, '');
            status.textContent = "Pushed them together for you.";
        } else if (chaos < 0.7) {
            display.value = realAnswer;
            calc.classList.add('upside-down');
            status.textContent = "80085 mode activated.";
        } else {
            display.value = "Ask Google";
        }
    } catch {
        display.value = "Syntax Error (Your fault)";
    }
}
