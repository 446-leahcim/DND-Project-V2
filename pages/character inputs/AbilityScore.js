let abilityScores = [];

const abilityForm = document.getElementById("abilityForm");
const rollStatsButton = document.getElementById("rollStats");

rollStatsButton.addEventListener("click", function() {
    ["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"]
        .forEach(id => {
            document.getElementById(id).value = statRoll();
        });
});

abilityForm.addEventListener("submit", function(event) {
    event.preventDefault();

    abilityScores = [
        {
            name: "Strength",
            score: Number(document.getElementById("strength").value)
        },
        {
            name: "Dexterity",
            score: Number(document.getElementById("dexterity").value)
        },
        {
            name: "Constitution",
            score: Number(document.getElementById("constitution").value)
        },
        {
            name: "Intelligence",
            score: Number(document.getElementById("intelligence").value)
        },
        {
            name: "Wisdom",
            score: Number(document.getElementById("wisdom").value)
        },
        {
            name: "Charisma",
            score: Number(document.getElementById("charisma").value)
        }
    ];

    console.log(abilityScores);

    localStorage.setItem("abilityScores", JSON.stringify(abilityScores));
});

function statRoll(min = 3, max = 20) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1)) + minCeiled;
}