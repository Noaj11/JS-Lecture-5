const images = document.querySelectorAll("#gallery img");
const popup = document.querySelector(".popup");
const popupImage = document.querySelector(".popup img");
const closeBtn = document.querySelector(".popup .closeBtn");
const nextBtn = document.querySelector(".popup .nextBtn");
const prevBtn = document.querySelector(".popup .prevBtn");

let currentImgIndex = 0;

function openPopupImage(event, index) {
  currentImgIndex = index;
  popup.classList.add("active");
  popupImage.src = event.target.src;
}

function closePopupImage(event) {
  if (
    event.target.classList.contains("popup") ||
    event.target.classList.contains("closeBtn")
  ) {
    popup.classList.remove("active");
  }

  if (event.key === "Escape") {
    popup.classList.remove("active");
  }
}

images.forEach((img, index) => {
  img.addEventListener("click", function () {
    openPopupImage(event, index);
  });
});

closeBtn.addEventListener("click", closePopupImage);
popup.addEventListener("click", closePopupImage);

function showNextImage() {
  currentImgIndex++;
  if (currentImgIndex >= images.length) {
    currentImgIndex = 0;
  }
  popupImage.src = images[currentImgIndex].src;
}

function showPreviousImage() {
  currentImgIndex--;
  if (currentImgIndex < 0) {
    currentImgIndex = images.length - 1;
  }
  popupImage.src = images[currentImgIndex].src;
}

nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPreviousImage);

document.addEventListener("keydown", function (event) {
  console.log(event.key);
  if (event.key === "ArrowRight") {
    showNextImage();
  } else if (event.key === "ArrowLeft") {
    showPreviousImage();
  } else if (event.key === "Escape") {
    closePopupImage(event);
  }
});