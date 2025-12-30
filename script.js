// ================= START SCREEN ELEMENTS =================
const startBtn = document.getElementById("startBtn");
const instructionBox = document.getElementById("instructionBox");
const quizBox = document.getElementById("quizBox");
const timerEl = document.getElementById("timer");

// ================= QUIZ ELEMENTS =================
const questionEl = document.getElementById("question");
const answersEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

// ================= TIMER =================
let totalTime = 50 * 60; // 50 minutes
let timer;

// ================= QUIZ STATE =================
let currentQuiz = 0;
let score = 0;

// ================= START BUTTON =================
startBtn.addEventListener("click", () => {
    instructionBox.style.display = "none";
    quizBox.style.display = "block";
    timerEl.style.display = "block";
    startTimer();
    loadQuiz();
});

// ================= TIMER FUNCTION =================
function startTimer() {
    timer = setInterval(() => {
        let minutes = Math.floor(totalTime / 60);
        let seconds = totalTime % 60;

        seconds = seconds < 10 ? "0" + seconds : seconds;
        timerEl.innerText = `${minutes}:${seconds}`;

        totalTime--;

        if (totalTime < 0) {
            clearInterval(timer);
            showResult();
        }
    }, 1000);
}

// ================= 50 QUESTIONS =================
const quizData = [
{question:"HTML stands for?",a:"Hyper Text Markup Language",b:"High Text Machine Language",c:"Hyperlinks Text Mark Language",d:"None",correct:"a"},
{question:"CSS is used for?",a:"Logic",b:"Database",c:"Styling",d:"Server",correct:"c"},
{question:"JavaScript is a ___ language",a:"Markup",b:"Programming",c:"Query",d:"Design",correct:"b"},
{question:"Which tag is used for JavaScript?",a:"<js>",b:"<javascript>",c:"<script>",d:"<code>",correct:"c"},
{question:"Which symbol is used for JS comments?",a:"//",b:"<!-- -->",c:"#",d:"**",correct:"a"},
{question:"Which is not a JS datatype?",a:"Number",b:"Boolean",c:"Float",d:"String",correct:"c"},
{question:"Which keyword declares variable?",a:"int",b:"var",c:"float",d:"string",correct:"b"},
{question:"Which method prints output?",a:"print()",b:"echo()",c:"console.log()",d:"write()",correct:"c"},
{question:"DOM stands for?",a:"Data Object Model",b:"Document Object Model",c:"Display Object Model",d:"None",correct:"b"},
{question:"Which operator compares value & type?",a:"==",b:"=",c:"===",d:"!=",correct:"c"},

{question:"Which is looping structure?",a:"if",b:"switch",c:"for",d:"break",correct:"c"},
{question:"Which keyword stops loop?",a:"stop",b:"exit",c:"break",d:"end",correct:"c"},
{question:"Array index starts from?",a:"0",b:"1",c:"-1",d:"2",correct:"a"},
{question:"Which adds item to array end?",a:"push()",b:"pop()",c:"shift()",d:"unshift()",correct:"a"},
{question:"Which removes last array element?",a:"push()",b:"pop()",c:"shift()",d:"slice()",correct:"b"},
{question:"Local storage stores data as?",a:"JSON",b:"String",c:"Object",d:"Array",correct:"b"},
{question:"Which keyword defines function?",a:"method",b:"func",c:"function",d:"define",correct:"c"},
{question:"JavaScript runs in?",a:"Server",b:"Browser",c:"Compiler",d:"Database",correct:"b"},
{question:"Which is event?",a:"click",b:"load",c:"mouseover",d:"All",correct:"d"},
{question:"Which converts JSON to object?",a:"JSON.parse()",b:"JSON.stringify()",c:"JSON.object()",d:"JSON.convert()",correct:"a"},

{question:"Which converts object to JSON?",a:"parse()",b:"stringify()",c:"convert()",d:"object()",correct:"b"},
{question:"Which keyword checks condition?",a:"for",b:"if",c:"loop",d:"case",correct:"b"},
{question:"Which is comparison operator?",a:"=",b:"==",c:"+",d:"*",correct:"b"},
{question:"Which is logical AND?",a:"||",b:"&&",c:"!",d:"==",correct:"b"},
{question:"Which is NOT a loop?",a:"for",b:"while",c:"do-while",d:"if",correct:"d"},
{question:"Which selects HTML element?",a:"getElementById",b:"querySelector",c:"Both",d:"None",correct:"c"},
{question:"JS file extension?",a:".java",b:".js",c:".jsx",d:".json",correct:"b"},
{question:"Which is popup box?",a:"alert",b:"prompt",c:"confirm",d:"All",correct:"d"},
{question:"Which symbol is OR?",a:"&&",b:"||",c:"!",d:"==",correct:"b"},
{question:"Which value means no value?",a:"null",b:"0",c:"undefined",d:"false",correct:"c"},

{question:"Which stores key-value pairs?",a:"Array",b:"Object",c:"String",d:"Number",correct:"b"},
{question:"Which joins array elements?",a:"join()",b:"concat()",c:"merge()",d:"push()",correct:"a"},
{question:"Which handles errors?",a:"try",b:"catch",c:"throw",d:"All",correct:"d"},
{question:"Which is JS framework?",a:"Django",b:"React",c:"Laravel",d:"Flask",correct:"b"},
{question:"Which is not JS framework?",a:"Angular",b:"Vue",c:"React",d:"Python",correct:"d"},
{question:"Which is ternary operator?",a:"?:",b:"&&",c:"||",d:"==",correct:"a"},
{question:"Which stops timer?",a:"stop()",b:"clearInterval()",c:"end()",d:"pause()",correct:"b"},
{question:"Which starts timer?",a:"setTimeout()",b:"setInterval()",c:"Both",d:"None",correct:"c"},
{question:"Which is ES6 feature?",a:"let",b:"const",c:"Arrow function",d:"All",correct:"d"},
{question:"JavaScript is ___ typed",a:"Static",b:"Dynamic",c:"Strong",d:"None",correct:"b"}
];

// ================= QUIZ FUNCTIONS =================
function loadQuiz() {
    deselectAnswers();
    const q = quizData[currentQuiz];
    questionEl.innerText = `${currentQuiz + 1}. ${q.question}`;
    a_text.innerText = q.a;
    b_text.innerText = q.b;
    c_text.innerText = q.c;
    d_text.innerText = q.d;
}

function deselectAnswers() {
    answersEls.forEach(ans => ans.checked = false);
}

function getSelected() {
    let answer;
    answersEls.forEach(ans => {
        if (ans.checked) answer = ans.id;
    });
    return answer;
}

// ================= SUBMIT BUTTON =================
submitBtn.addEventListener("click", () => {
    const answer = getSelected();
    if (!answer) return;

    if (answer === quizData[currentQuiz].correct) score++;
    currentQuiz++;

    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        clearInterval(timer);
        showResult();
    }
});

// ================= RESULT =================
function showResult() {
    quizBox.innerHTML = `
        <h2>Test Completed ✅</h2>
        <h3>Your Score: ${score} / ${quizData.length}</h3>
        <p>Percentage: ${(score / quizData.length * 100).toFixed(2)}%</p>
        <button onclick="location.reload()">Restart Test</button>
    `;
}
