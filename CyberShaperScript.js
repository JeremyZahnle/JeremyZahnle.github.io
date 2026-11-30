console.log ("JavaScript works ")

// Declaring points awarded for each answer, the board with the most points
// will be recommended in a popup
const answerPoints = {
    wave_size: {
        "1-2": { longboard: 3, fish: 1 },
        "3-5": { fish: 3, shortboard: 3},
        "6-plus": { shortboard: 3, fish: 1 }
    },
    surfing_style: {
        "high-performance": { shortboard: 4, fish: 2, longboard: -2 },
        "cruising": { longboard: 4, fish: 2 },
        "hybrid": { fish: 4 }
    },
    waves_per_session: {
        "0-2": { longboard: 2 },
        "3-6": { fish: 2 },
        "6-plus": { shortboard: 2 }
    },
    experience: {
        "less-than-one-year": { longboard: 6, fish: 2 },
        "1-3-years": { fish: 1, shortboard: 1 },
        "3-plus-years": { shortboard: 4, fish: 1 }
    }
};

// I decided the height and weight questions would be far too difficult to be a determinant in the surfboard/dimesnions that
// are returned, so I have removed the question. These parameters also aren't enough to determine surfboard dimensions
// so poor recommendations would occur frequently

// Initialize the board names 
const boardNames = {
    longboard: "Longboard",
    fish: "Fish / Midlength",
    shortboard: "High Performance Shortboard"
};

// Descriptions which will pop up in a message along with the recommended board
const boardDescriptions = {
    longboard: "You should definitely look in to purchasing a longboard. This will help you get more waves, cruise, and have less strain while paddling!",
    fish: "A fish or midlength will help you get more waves, but with more maneuverability than a longboard",
    shortboard: "A high performance shortboard is designed for maximizing maneuverability for turns and tucking in to barrels. These are generally recommended for more experienced surfers"
};

// calling the form class and storing it in a variable
const form = document.querySelector(".board-finder-form");
const result = document.getElementById("board-result");


function addPoints(scores, points) {
    for (const board in points) {
        scores[board] += points[board];
    }
}

// Submit event that helps display the recommendation without reloading
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const scores = { longboard: 0, fish: 0, shortboard: 0 };

// for loop for questions and checking selected answers to add points 
    for (const question in answerPoints) {
        const selected = form.querySelector('input[name="' + question + '"]:checked');
        if (selected) {
            addPoints(scores, answerPoints[question][selected.value]);
        }
    }

// Remove two points from each board if the user already owns it (I feel like it would be weird to recommend a board that is already owned)
    const ownedBoards = form.querySelectorAll('input[name="current_boards"]:checked');

    ownedBoards.forEach(function (input) {
        if (input.value === "longboard") {
            scores.longboard -= 2;
        } else if (input.value === "fish-midlength") {
            scores.fish -= 2;
        } else if (input.value === "high-performance-shortboard") {
            scores.shortboard -= 2;
        }
    });



    const ranking = ["fish", "longboard", "shortboard"];
    let winner = ranking[0];
    ranking.forEach(function (board) {
        if (scores[board] > scores[winner]) {
            winner = board;
        }
    });

    document.getElementById("recommended-board").textContent = boardNames[winner];
    document.getElementById("recommendation-reason").textContent = boardDescriptions[winner];
    document.getElementById("recommendation-scores").textContent =
        "Points: Longboard " + scores.longboard +
        " | Fish / Midlength " + scores.fish +
        " | Shortboard " + scores.shortboard;

    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
