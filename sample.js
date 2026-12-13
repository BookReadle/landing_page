const quiz = document.getElementById("quiz");
const feedback = document.getElementById("feedback");

quiz.addEventListener("change", (event) => {
  feedback.textContent = event.target.value === "b"
    ? "Exactly. The cue sparks a craving, the craving prompts a response, and the reward reinforces the loop."
    : "Try once more. Think of spotting your walking shoes, wanting fresh air, stepping outside, and enjoying the walk.";
});

quiz.hidden = false;
document.getElementById("fallback").hidden = true;
