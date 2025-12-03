// Spooky variables
let ghostCount = 0;
let fearLevels = ['😊', '😐', '😰', '😱', '💀'];
let currentFearLevel = 0;

// DOM elements
const output = document.getElementById('output');
const commandInput = document.getElementById('command-input');
const ghostCountEl = document.getElementById('ghost-count');
const fearLevelEl = document.getElementById('fear-level');
const spookyTimeEl = document.getElementById('spooky-time');
const summonBtn = document.getElementById('summon-btn');
const screamBtn = document.getElementById('scream-btn');
const ghosts = document.querySelectorAll('.ghost');
const pumpkins = document.querySelectorAll('.pumpkin');

// Spooky messages
const spookyMessages = [
    "The spirits are restless tonight...",
    "Did you hear that? Something's watching...",
    "The veil between worlds grows thin...",
    "Shadows move in the corner of your eye...",
    "A cold wind blows through the terminal...",
    "The ghosts whisper your name...",
    "Beware! The haunting has begun!",
    "Something wicked this way comes...",
    "The darkness calls to you...",
    "Your soul belongs to us now..."
];

const commands = {
    help: "Available commands: help, summon, banish, scream, time, clear, about",
    summon: "🔮 Summoning spirits from the void...",
    banish: "✨ Attempting to banish the spirits...",
    scream: "😱 AAAAAHHHHHHHHH!!!",
    time: () => `Current time: ${new Date().toLocaleTimeString()}`,
    clear: "CLEAR",
    about: "KIROWEEN v1.0 - A haunted terminal experience. Created for those brave enough to face the darkness..."
};

// Initialize
function init() {
    addOutput("👻 Welcome to KIROWEEN 👻");
    addOutput("Type 'help' for available commands...");
    addOutput("If you dare...");
    updateTime();
    setInterval(updateTime, 1000);
    setInterval(randomSpookyEvent, 15000);
}

// Add output to terminal
function addOutput(text, className = '') {
    const line = document.createElement('div');
    line.className = `output-line ${className}`;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

// Handle commands
commandInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const cmd = commandInput.value.trim().toLowerCase();
        if (cmd) {
            addOutput(`👻 $ ${cmd}`);
            executeCommand(cmd);
            commandInput.value = '';
        }
    }
});

function executeCommand(cmd) {
    if (cmd === 'clear') {
        output.innerHTML = '';
        return;
    }
    
    if (commands[cmd]) {
        const response = typeof commands[cmd] === 'function' ? commands[cmd]() : commands[cmd];
        addOutput(response);
        
        if (cmd === 'summon') {
            summonSpirit();
        } else if (cmd === 'banish') {
            banishSpirit();
        } else if (cmd === 'scream') {
            triggerScream();
        }
    } else {
        addOutput(`Unknown command: ${cmd}. Type 'help' for available commands.`);
        increaseFear();
    }
}

// Update time
function updateTime() {
    const now = new Date();
    spookyTimeEl.textContent = now.toLocaleTimeString();
}

// Summon spirit
function summonSpirit() {
    ghostCount++;
    ghostCountEl.textContent = ghostCount;
    increaseFear();
    
    setTimeout(() => {
        addOutput(spookyMessages[Math.floor(Math.random() * spookyMessages.length)]);
    }, 1000);
    
    // Make ghosts more active
    ghosts.forEach(ghost => {
        ghost.style.animation = 'float 2s ease-in-out infinite';
    });
}

// Banish spirit
function banishSpirit() {
    if (ghostCount > 0) {
        ghostCount--;
        ghostCountEl.textContent = ghostCount;
        decreaseFear();
        addOutput("✨ A spirit has been banished... for now.");
    } else {
        addOutput("There are no spirits to banish... yet.");
    }
}

// Increase fear level
function increaseFear() {
    if (currentFearLevel < fearLevels.length - 1) {
        currentFearLevel++;
        fearLevelEl.textContent = fearLevels[currentFearLevel];
        
        if (currentFearLevel >= 3) {
            document.body.style.animation = 'shake 0.5s infinite';
        }
    }
}

// Decrease fear level
function decreaseFear() {
    if (currentFearLevel > 0) {
        currentFearLevel--;
        fearLevelEl.textContent = fearLevels[currentFearLevel];
        
        if (currentFearLevel < 3) {
            document.body.style.animation = 'none';
        }
    }
}

// Random spooky events
function randomSpookyEvent() {
    const events = [
        () => {
            addOutput("💀 " + spookyMessages[Math.floor(Math.random() * spookyMessages.length)]);
        },
        () => {
            document.body.style.filter = 'invert(1)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 200);
        },
        () => {
            summonSpirit();
        }
    ];
    
    const randomEvent = events[Math.floor(Math.random() * events.length)];
    randomEvent();
}

// Trigger scream
function triggerScream() {
    document.body.style.animation = 'shake 0.1s';
    setTimeout(() => {
        document.body.style.animation = 'none';
    }, 500);
    
    addOutput("The spirits heard your scream!");
    increaseFear();
}

// Ghost click handlers
ghosts.forEach(ghost => {
    ghost.addEventListener('click', () => {
        ghost.style.transform = 'scale(2) rotate(360deg)';
        addOutput("👻 BOO! A ghost startled you!");
        increaseFear();
        
        setTimeout(() => {
            ghost.style.transform = '';
        }, 500);
    });
});

// Pumpkin click handlers
pumpkins.forEach(pumpkin => {
    pumpkin.addEventListener('click', () => {
        pumpkin.style.transform = 'scale(1.5) rotate(720deg)';
        addOutput("🎃 The pumpkin grins at you menacingly...");
        
        setTimeout(() => {
            pumpkin.style.transform = '';
        }, 500);
    });
});

// Button handlers
summonBtn.addEventListener('click', () => {
    addOutput("🔮 Summoning spirits from the void...");
    summonSpirit();
});

screamBtn.addEventListener('click', () => {
    addOutput("😱 AAAAAHHHHHHHHH!!!");
    triggerScream();
});

// Initialize on load
init();
