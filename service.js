// Scroll animations + counter (merged for performance)
const cards = document.querySelectorAll(".service-card.animate");
const counters = document.querySelectorAll(".counter");
const counterSection = document.querySelector(".counter-section");

let counterStarted = false;

function onScroll() {
  const windowHeight = window.innerHeight;

  cards.forEach(card => {
    if (card.getBoundingClientRect().top < windowHeight - 100) {
      card.classList.add("active");
    }
  });

  if (!counterStarted && counterSection.getBoundingClientRect().top < windowHeight - 100) {
    startCounter();
    counterStarted = true;
  }
}

function startCounter() {
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;
    const increment = Math.ceil(target / 50);

    const update = () => {
      count += increment;
      if (count < target) {
        counter.textContent = count;
        setTimeout(update, 20);
      } else {
        counter.textContent = target + " +";
      }
    };
    update();
  });
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", onScroll);

// Accordion
document.querySelectorAll(".accordion-item").forEach(item => {
  const header = item.querySelector(".accordion-header");
  const content = item.querySelector(".accordion-content");
  const icon = header.querySelector("span");

  if (item.classList.contains("active")) {
    content.style.maxHeight = content.scrollHeight + "px";
  }

  header.addEventListener("click", () => {
    const open = item.classList.contains("active");
    item.classList.toggle("active");
    content.style.maxHeight = open ? null : content.scrollHeight + "px";
    icon.textContent = open ? "+" : "−";
  });
});
