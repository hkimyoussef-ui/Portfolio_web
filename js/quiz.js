
function escapeHTML(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

document.getElementById("quizForm").addEventListener("submit", function (e) {
    e.preventDefault();

    var answers = {
        q1: "a",
        q2: "b",
        q3: "a",
        q4: "b",
        q5: "c",
        q6: "b",
        q7: "b",
        q8: "b",
        q9: "b",
        q10: "c",
        q11: "b",
        q12: "c"
    };

    var correctTexts = {
        q1: "Hyper Text Markup Language",
        q2: "<h1>",
        q3: '<img src="photo.jpg">',
        q4: "Cascading Style Sheets",
        q5: "color",
        q6: "<main>",
        q7: '<link rel="stylesheet" href="style.css">',
        q8: "<ul>",
        q9: "src",
        q10: "<!-- commentaire -->",
        q11: "padding",
        q12: "JavaScript"
    };

    var score = 0;
    var total = 12;
    var resultHTML = "<h3>Résultats du quiz</h3>";
    var i;
    var q;
    var selected;
    var userAnswer;

    for (i = 1; i <= total; i++) {
        q = "q" + i;
        selected = document.querySelector('input[name="' + q + '"]:checked');

        if (selected !== null) {
            userAnswer = selected.value;
        } else {
            userAnswer = null;
        }

        if (userAnswer === answers[q]) {
            score = score + 1;
            resultHTML += "<p class='correct'>Question " + i + " : Correct (" + escapeHTML(correctTexts[q]) + ")</p>";
        } else {
            resultHTML += "<p class='incorrect'>Question " + i + " : Incorrect. La bonne réponse est : <strong>" + escapeHTML(correctTexts[q]) + "</strong></p>";
        }
    }

    resultHTML = "<p><strong>Votre note : " + score + " / " + total + "</strong></p>" + resultHTML;

    var resultDiv = document.getElementById("result");
    resultDiv.innerHTML = resultHTML;
    resultDiv.style.display = "block";
    resultDiv.scrollIntoView({ behavior: "smooth", block: "start" });
});
