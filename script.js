const questions = [
                { text: "Quem prevê a chuva são os profetas?", answer: true },
                { text: "Eles observam a natureza?", answer: true },
                { text: "Eles vivem no campo?", answer: true },
                { text: "A chuva vem da terra?", answer: false },
                { text: "Nuvem escura é sinal de dia ensolarado?", answer: false },
                { text: "Formiga pode avisar chuva?", answer: true },
                { text: "Passarinho canta antes da chuva?", answer: true },
                { text: "Vento forte pode trazer chuva?", answer: true },
                { text: "A chuva deixa o chão seco?", answer: false },
                { text: "A chuva ajuda as plantas?", answer: true },
                { text: "Sem chuva tem plantinha?", answer: false },
                { text: "A chuva ajuda o milho a crescer?", answer: true },
                { text: "Os profetas aprendem com o tempo?", answer: true },
                { text: "Eles capturam os bichinhos?", answer: false },
                { text: "Chuva é boa para a terra?", answer: true },
                { text: "A seca é quando falta sol?", answer: false },
                { text: "A lua pode ajudar a prever?", answer: true },
                { text: "Os profetas ajudam as pessoas?", answer: true },
                { text: "A natureza dá sinais?", answer: true },
                { text: "Cuidar da natureza é importante?", answer: true }
];

let currentQuestionIndex = 0;
let score = 0;
let level = 1;
let isAnswering = false;

const characterImg = document.getElementById('character-img');
const questionText = document.getElementById('question-text');
const scoreEl = document.getElementById('score');
const levelEl = document.getElementById('level');
const progressEl = document.getElementById('progress');
const rainContainer = document.getElementById('rain-container');

const marker = document.getElementById('player-marker');
const character = document.getElementById('character');
const background = document.getElementById('background');

function startGame() {

                document.getElementById('intro-screen')
                                .classList.replace('visible', 'hidden');

                document.getElementById('end-screen')
                                .classList.replace('visible', 'hidden');

                document.getElementById('game-container')
                                .classList.replace('hidden', 'visible');

                currentQuestionIndex = 0;
                score = 0;
                level = 1;

                loadQuestion();
}

function loadQuestion() {

                if (currentQuestionIndex >= questions.length) {
                                endGame();
                                return;
                }

                questionText.textContent =
                                questions[currentQuestionIndex].text;

                updateHUD();
                updateTrail();

                isAnswering = false;
}

function updateHUD() {

                scoreEl.textContent = `Pontuação: ${score}`;
                levelEl.textContent = `Fase: ${level}`;
                progressEl.textContent =
                                `Progresso: ${currentQuestionIndex}/${questions.length}`;
}

function updateTrail() {

                const progress =
                                (currentQuestionIndex / questions.length) * 100;

                marker.style.left = `${progress}%`;

                character.style.left =
                                `${20 + (progress * 0.6)}%`;

                /* Mudança de ambiente */

                if (progress < 33) {
                                background.style.filter = "brightness(0.7)";
                }

                else if (progress < 66) {
                                background.style.filter =
                                                "brightness(0.9) saturate(1.2)";
                }

                else {
                                background.style.filter =
                                                "brightness(1.1) saturate(1.4)";
                }
}

function respond(userAnswer) {

                if (isAnswering) return;

                isAnswering = true;

                const correct =
                                questions[currentQuestionIndex].answer === userAnswer;

                characterImg.classList.remove('bounce', 'shake');

                void characterImg.offsetWidth;

                if (correct) {

                                score += 10;

                                characterImg.src = 'assets/feliz.png';

                                characterImg.classList.add('bounce');

                                makeRain();

                } else {

                                characterImg.src = 'assets/triste.png';

                                characterImg.classList.add('shake');
                }

                setTimeout(() => {

                                characterImg.src = 'assets/neutro.png';

                                currentQuestionIndex++;

                                if (
                                                currentQuestionIndex % 3 === 0 &&
                                                currentQuestionIndex > 0
                                ) {
                                                level++;
                                }

                                loadQuestion();

                }, 1200);
}

function makeRain() {

                for (let i = 0; i < 30; i++) {

                                const drop = document.createElement('div');

                                drop.classList.add('rain-drop');

                                drop.style.left =
                                                Math.random() * 100 + "vw";

                                drop.style.animationDuration =
                                                (Math.random() * 0.5 + 0.5) + "s";

                                rainContainer.appendChild(drop);

                                setTimeout(() => {
                                                drop.remove();
                                }, 1000);
                }
}

function endGame() {

                document.getElementById('game-container')
                                .classList.replace('visible', 'hidden');

                document.getElementById('end-screen')
                                .classList.replace('hidden', 'visible');

                document.getElementById('final-score')
                                .textContent = `Pontuação Final: ${score}`;
}

document.getElementById('start-btn')
                .addEventListener('click', startGame);

document.getElementById('btn-yes')
                .addEventListener('click', () => respond(true));

document.getElementById('btn-no')
                .addEventListener('click', () => respond(false));

document.getElementById('restart-btn')
                .addEventListener('click', startGame);