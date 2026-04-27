function play(choice) {

    let options = ["pierre", "feuille", "ciseaux"];
    let ai = options[Math.floor(Math.random() * 3)];

    let result = "";

    if (choice === ai) {
        result = "Égalité";
    }
    else if (
        (choice === "pierre" && ai === "ciseaux") ||
        (choice === "feuille" && ai === "pierre") ||
        (choice === "ciseaux" && ai === "feuille")
    ) {
        result = "Victoire";
    } else {
        result = "Défaite";
    }

    document.getElementById("resultat").innerHTML =
        `Toi : ${choice} <br> IA : ${ai} <br><strong>${result}</strong>`;
}