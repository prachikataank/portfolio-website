const words = [
"Web Developer",
"Frontend Developer",
"Freelancer",
"UI Designer"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let currentChars = "";

function type() {
    if(wordIndex < words.length) {

        currentWord = words[wordIndex];
        currentChars = currentWord.slice(0, ++charIndex);

        document.getElementById("typing").textContent = currentChars;

        if(currentChars.length === currentWord.length) {
            wordIndex++;
            charIndex = 0;

            if(wordIndex === words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(type, 200);
}

type();