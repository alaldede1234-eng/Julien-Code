document.getElementById("btn").addEventListener("click", () => {
    const msg = document.getElementById("message");
    msg.textContent = "Bravo , ton JavaScript fonctionne !";
});




document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("randomTestBtn");
    if (!btn) return;

    btn.addEventListener("click", () => {

        // Remplir toutes les réponses aléatoirement
        for (let i = 0; i < questions.length; i++) {
            userAnswers[i] = Math.floor(Math.random() * 4);
        }

        // Calcul du score
        score = 0;
        for (let i = 0; i < questions.length; i++) {
            if (userAnswers[i] === questions[i].correct) {
                score++;
            }
        }

        // Fin de l'examen
        endExam();
    });
});
