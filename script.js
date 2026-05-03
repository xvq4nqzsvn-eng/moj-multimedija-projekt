function startJourney() {
  document.querySelector(".story").scrollIntoView({
    behavior: "smooth"
  });
}

const stories = document.querySelectorAll(".story");

window.addEventListener("scroll", () => {
  stories.forEach(story => {
    const position = story.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      story.classList.add("show");
    }
  });
});