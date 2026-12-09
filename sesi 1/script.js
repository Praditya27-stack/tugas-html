document.addEventListener("DOMContentLoaded", function () {
  const learnMoreBtn = document.getElementById("btn-pelajari");
  if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", function () {
      const biodataSection = document.getElementById("biodata");
      if (biodataSection) {
        biodataSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});
