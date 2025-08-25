
let slideIndex = 0;
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");

    function showSlide(index) {
      if (index >= slides.length) slideIndex = 0;
      if (index < 0) slideIndex = slides.length - 1;

      slides.forEach((slide, i) => {
        slide.style.display = "none";
        dots[i].classList.remove("active");
      });

      slides[slideIndex].style.display = "block";
      dots[slideIndex].classList.add("active");
    }

    document.querySelector(".next").addEventListener("click", () => {
      slideIndex++;
      showSlide(slideIndex);
    });

    document.querySelector(".prev").addEventListener("click", () => {
      slideIndex--;
      showSlide(slideIndex);
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        slideIndex = i;
        showSlide(slideIndex);
      });
    });

    // Auto play
    setInterval(() => {
      slideIndex++;
      showSlide(slideIndex);
    }, 5000);

    // Init
    showSlide(slideIndex);