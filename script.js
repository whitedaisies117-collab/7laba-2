

let prevBtn = document.querySelector('.sprint__arrow-btn[aria-label="Previous slide"]');
let nextBtn = document.querySelector('.sprint__arrow-btn[aria-label="Next slide"]');
let bar = document.querySelector('.sprint__progress-bar');

nextBtn.onclick = function() {
  bar.style.width = '100%';
};

prevBtn.onclick = function() {
  bar.style.width = '35%';
};



