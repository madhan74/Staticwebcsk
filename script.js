// CSK Playing XI
const players = [
    "MS Dhoni (C)",
    "Ruturaj Gaikwad",
    "Devon Conway",
    "Ajinkya Rahane",
    "Ravindra Jadeja",
    "Moeen Ali",
    "Shivam Dube",
    "Deepak Chahar",
    "Maheesh Theekshana",
    "Matheesha Pathirana",
    "Tushar Deshpande"
];

const playerList = document.getElementById("playerList");

players.forEach(player => {
    const div = document.createElement("div");
    div.className = "player";
    div.innerText = player;
    playerList.appendChild(div);
});

// Fan Message Function
function showMessage() {
    const name = document.getElementById("fanName").value;
    const output = document.getElementById("output");

    if (name === "") {
        output.innerText = "Please enter your name!";
    } else {
        output.innerText = `Welcome ${name}! Whistle Podu 💛🦁`;
    }
}
