// JavaScript functions added for Thanatcha's anime-themed website

function showWelcome() {
    var message = document.getElementById("welcomeMessage");
    if (message) {
        message.innerHTML = "Welcome to my Jujutsu-inspired anime world!";
    }
}

function checkAnimeEnergy() {
    var name = document.getElementById("fanName").value;
    var hours = document.getElementById("studyHours").value;
    var mood = document.getElementById("animeMood").value;
    var result = document.getElementById("animeResult");

    if (name === "" || hours === "") {
        result.innerHTML = "Please enter your name and study hours.";
        return;
    }

    hours = Number(hours);

    var grade = "";
    if (hours >= 6) {
        grade = "Special Grade Focus";
    } else if (hours >= 4) {
        grade = "Grade 1 Focus";
    } else if (hours >= 2) {
        grade = "Grade 2 Focus";
    } else {
        grade = "Beginner Energy";
    }

    result.innerHTML =
        name + ", your anime energy is: " + grade +
        "<br>Mood: " + mood +
        "<br>Today’s mission: study hard, stay calm, and protect your own future.";
}
