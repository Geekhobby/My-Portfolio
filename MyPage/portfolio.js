document.addEventListener("DOMContentLoaded", () => {
  const images = [
    "printerfix.jpg",
    "osinstallation.JPG",
    "pc building.jpg",
    "support.jpg"
  ];

  let currentIndex = 0;
  const aboutImg = document.getElementById("aboutImg");
  const dotsContainer = document.getElementById("dots");
  let autoSlide;

  // Create dots dynamically
  images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => {
      currentIndex = index;
      showImage(currentIndex);
      resetAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });

  function showImage(index) {
    aboutImg.src = images[index];

    // update active dot
    const dots = dotsContainer.querySelectorAll("span");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function startAutoSlide() {
    autoSlide = setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    }, 5000); // every 4 seconds
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  function showImage(index) {
  aboutImg.classList.add("fade-out"); // start fade-out

  setTimeout(() => {
    aboutImg.src = images[index];     // swap image
    aboutImg.classList.remove("fade-out"); // fade back in

    // update dots
    const dots = dotsContainer.querySelectorAll("span");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }, 250); // half of 0.6s transition
}



  // Init
  showImage(currentIndex);
  startAutoSlide();
});
