const message = `My Sona❤️,

I know I hurt you… and I hate the fact that my mistakes made you upset.
You mean too much to me to ever take you for granted.

Sometimes I act immature, sometimes I react without thinking — but please believe me, my love for you has never been careless.

I am truly sorry.
Not just because you are mad…
But because I never want to be the reason behind your tears.

You are my comfort, my peace, my safest place.
And I promise to learn, to grow, and to become better — for us.

Please forgive this imperfect man who loves you perfectly. ❤️

Forever yours,
Golu❤️`;

let i = 0;

function typeWriter() {
    if (i < message.length) {
        document.getElementById("typedText").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

function openLetter() {

    // Hide envelope
    document.querySelector(".envelope").style.display = "none";

    // Show letter
    const letter = document.getElementById("letter");
    letter.style.display = "block";

    // Smooth scroll to letter
    letter.scrollIntoView({ behavior: "smooth" });

    // Play music
    document.getElementById("bgMusic").play().catch(()=>{});

    typeWriter();
    startCountdown();
    createHearts();
}

function forgive() {

    document.getElementById("response").innerHTML =
    alert("Thank you for forgiving me 🥺\nI swear I will be a better man for you.\nI love you endlessly ❤️");

}

function startCountdown() {
    const startDate = new Date("2024-05-19"); // 🔥 CHANGE THIS
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("countdown").innerHTML =
    `We have been together for ${days} beautiful days ❤️`;
}

function createHearts() {
    const hearts = document.querySelector('.hearts');
    for (let i = 0; i < 30; i++) {
        let heart = document.createElement("span");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 5 + 3) + "s";
        hearts.appendChild(heart);
    }
}

function noClick() {
    alert("Error 404 😌\nThe 'No' option does not exist in our love story ❤️🥺");
}

// function yesClick() {
//     alert("Thank you for giving me another chance ❤️ I promise to protect your heart forever.❤️🥺");
// }