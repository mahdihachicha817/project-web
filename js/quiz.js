// =====================================================
// Quiz : réseaux et cybersécurité
// Calcule la note du visiteur et affiche les bonnes réponses
// =====================================================

// Bonne réponse de chaque question (lettre + texte affiché dans la correction)
const bonnesReponses = [
    { lettre: "c", texte: "7 couches" },
    { lettre: "b", texte: "DHCP" },
    { lettre: "d", texte: "443" },
    { lettre: "b", texte: "32 bits" },
    { lettre: "c", texte: "128 bits" },
    { lettre: "c", texte: "Le routeur" },
    { lettre: "a", texte: "DNS" },
    { lettre: "c", texte: "255.255.255.0" },
    { lettre: "b", texte: "SSH" },
    { lettre: "b", texte: "Segmenter logiquement un réseau" },
    { lettre: "a", texte: "Filtrer le trafic réseau" },
    { lettre: "b", texte: "DDoS" }
];

const formulaire = document.getElementById("quiz");
const resultat = document.getElementById("resultat");
const note = document.getElementById("note");
const correction = document.getElementById("correction");

// Quand le visiteur clique sur "Valider"
formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault(); // empêche le rechargement de la page

    let score = 0;
    correction.innerHTML = ""; // vide l'ancienne correction

    for (let i = 0; i < bonnesReponses.length; i++) {
        // Récupère le bouton radio coché pour la question i+1
        const choix = document.querySelector('input[name="q' + (i + 1) + '"]:checked');
        const ligne = document.createElement("li");

        if (choix !== null && choix.value === bonnesReponses[i].lettre) {
            score++;
            ligne.className = "juste";
            ligne.textContent = bonnesReponses[i].texte + " ✔ (bonne réponse)";
        } else {
            ligne.className = "faux";
            ligne.textContent = bonnesReponses[i].texte + " ✘ (votre réponse était fausse ou vide)";
        }

        correction.appendChild(ligne);
    }

    // Affiche la note sur 20 et sur le nombre de questions
    const sur20 = (score * 20 / bonnesReponses.length).toFixed(2);
    note.textContent = score + " / " + bonnesReponses.length + "  (" + sur20 + " / 20)";

    resultat.hidden = false;
    resultat.scrollIntoView({ behavior: "smooth" });
});

// Quand le visiteur clique sur "Recommencer", on cache le résultat
formulaire.addEventListener("reset", function () {
    resultat.hidden = true;
});
