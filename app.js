let currentPeriod = 1;

let scores = {
    A: [0,0,0,0,0,0],
    B: [0,0,0,0,0,0]
};

let fouls = { A:0, B:0 };
let rebounds = { A:0, B:0 };

function updateDisplay() {
    document.getElementById("scoreA").textContent = scores.A[currentPeriod-1];
    document.getElementById("scoreB").textContent = scores.B[currentPeriod-1];

    document.getElementById("foulsA").textContent = fouls.A;
    document.getElementById("rebA").textContent = rebounds.A;

    document.getElementById("foulsB").textContent = fouls.B;
    document.getElementById("rebB").textContent = rebounds.B;
}

function addPoints(team, pts) {
    scores[team][currentPeriod-1] += pts;
    updateDisplay();
}

function subtractPoint(team) {
    if (scores[team][currentPeriod-1] > 0) {
        scores[team][currentPeriod-1]--;
    }
    updateDisplay();
}

function addFoul(team) {
    fouls[team]++;
    updateDisplay();
}

function addRebound(team) {
    rebounds[team]++;
    updateDisplay();
}

function changePeriod() {
    currentPeriod++;
    if (currentPeriod > 6) currentPeriod = 1;
    document.getElementById("period").textContent = currentPeriod;
    updateDisplay();
}

function showTotal() {
    let totalA = scores.A.reduce((a,b)=>a+b,0);
    let totalB = scores.B.reduce((a,b)=>a+b,0);

    document.getElementById("scoreA").textContent = totalA;
    document.getElementById("scoreB").textContent = totalB;
}

function editName(team) {
    let newName = prompt("Nuevo nombre del equipo:");
    if (!newName) return;

    document.getElementById("team"+team+"Name").textContent = newName;
    document.getElementById("label"+team).textContent = newName;
}

function resetAll() {
    scores = {
        A: [0,0,0,0,0,0],
        B: [0,0,0,0,0,0]
    };

    fouls.A = fouls.B = 0;
    rebounds.A = rebounds.B = 0;
    currentPeriod = 1;

    document.getElementById("period").textContent = 1;

    updateDisplay();
}

function saveMatch() {
    let text = "RESULTADO DEL PARTIDO\n\n";

    for (let i=0; i<6; i++) {
        text += `Tiempo ${i+1}: ${scores.A[i]} - ${scores.B[i]}\n`;
    }

    text += `\nFaltas: A ${fouls.A} | B ${fouls.B}`;
    text += `\nRebotes: A ${rebounds.A} | B ${rebounds.B}`;

    text += "\n\nTOTAL:\n";
    let totalA = scores.A.reduce((a,b)=>a+b,0);
    let totalB = scores.B.reduce((a,b)=>a+b,0);
    text += `${totalA} - ${totalB}`;

    let blob = new Blob([text], { type:"text/plain" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "partido_hondarribia.txt";
    a.click();
}
