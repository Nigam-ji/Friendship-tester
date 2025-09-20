let yourname = document.getElementById("yourname");
let friend_name = document.getElementById("friendname");
let submit_btn = document.getElementById("submit-btn");
let reset_btn = document.getElementById("reset-btn");
let try_again_btn = document.getElementById("try-again-btn");
let hide_score_btn = document.getElementById("hide-score-btn");
let showScore = document.getElementById("result-div");

let lastYourName = "";
let lastFriendName = "";
let lastScore = null;

// Generate and show score
function showFriendshipScore() {
  const currentYourName = yourname.value.trim();
  const currentFriendName = friend_name.value.trim();

  if (currentYourName !== "" && currentFriendName !== "") {
    // Prevent repeat if names are unchanged
    if (
      currentYourName === lastYourName &&
      currentFriendName === lastFriendName &&
      lastScore !== null
    ) {
      return;
    }

    // Generate and store score
    lastYourName = currentYourName;
    lastFriendName = currentFriendName;
    lastScore = Math.round(Math.random() * 100);

    showScore.innerHTML = ""; // Clear previous result

    let heading = document.createElement("h3");
    heading.textContent = `${currentYourName} and ${currentFriendName}'s friendship score is ${lastScore}%`;
    showScore.appendChild(heading);

    let category = document.createElement("p");
    category.style.fontSize = "18px";
    category.style.marginTop = "10px";

    if (lastScore > 80) {
      category.textContent = "You are BEST FRIENDS! 🥳👯‍♀️";
      category.style.color = "#2ecc71";
    } else if (lastScore > 50) {
      category.textContent = "You are GOOD FRIENDS! 😊👍";
      category.style.color = "#3498db";
    } else if (lastScore > 30) {
      category.textContent = "You are FRIENDS. 🙂";
      category.style.color = "#f39c12";
    } else {
      category.textContent = "You are ENEMIES 😡💔";
      category.style.color = "#e74c3c";
    }

    showScore.appendChild(category);
    showScore.style.display = "block"; // Ensure it's visible
  } else {
    showScore.innerHTML = "";
    let warning = document.createElement("p");
    warning.textContent = "Please enter both names!";
    warning.style.color = "red";
    warning.style.fontWeight = "bold";
    showScore.appendChild(warning);

    // Reset stored names
    lastYourName = "";
    lastFriendName = "";
    lastScore = null;
  }
}

// Submit button
submit_btn.addEventListener("click", showFriendshipScore);

// Try Again button
try_again_btn.addEventListener("click", () => {
  // Allow retry even with same names
  if (yourname.value.trim() && friend_name.value.trim()) {
    lastScore = null; // Clear previous score so new one is allowed
    showFriendshipScore();
  }
});

// Reset button
reset_btn.addEventListener("click", () => {
  yourname.value = "";
  friend_name.value = "";
  showScore.innerHTML = "<h3>See your friendship score</h3>";
  lastYourName = "";
  lastFriendName = "";
  lastScore = null;
  showScore.style.display = "block";
});

// Hide Score button
hide_score_btn.addEventListener("click", () => {
  showScore.style.display = "none";
});
