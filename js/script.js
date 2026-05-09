const board = document.getElementById("gameBoard");
const modal = document.getElementById("modal");

let images = [
  "images/tintin.jpg","images/tintin.jpg",
  "images/nutnut.jpg","images/nutnut.jpg",
  "images/elsa.jpg","images/elsa.jpg",
  "images/zeki.jpg","images/zeki.jpg",
  "images/gio.jpg","images/gio.jpg",
  "images/kuting.jpg","images/kuting.jpg",
  "images/mark.jpg","images/mark.jpg",
  "images/sesang.jpg","images/sesang.jpg",
  "images/she.jpg","images/she.jpg",
  "images/joyce.jpg","images/joyce.jpg",
  "images/jenjen.jpg","images/jenjen.jpg",
  "images/zhian.jpg","images/zhian.jpg",
  "images/sam.jpg","images/sam.jpg",
  "images/gia.jpg","images/gia.jpg"
];

// 💜 SHUFFLE
images.sort(() => Math.random() - 0.5);

let firstCard = null;
let secondCard = null;
let lock = false;

// 💜 CREATE CARDS
images.forEach(src => {

  const card = document.createElement("div");
  card.classList.add("card");

  const inner = document.createElement("div");
  inner.classList.add("card-inner");

  const front = document.createElement("div");
  front.classList.add("card-front");

  const back = document.createElement("div");
  back.classList.add("card-back");
  back.textContent = "💜";

  const img = document.createElement("img");
  img.src = src;

  front.appendChild(img);

  inner.appendChild(front);
  inner.appendChild(back);

  card.appendChild(inner);

  // 💜 CLICK EVENT
  card.addEventListener("click", () => {

    if (lock || card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    // FIRST CARD
    if (!firstCard) {
      firstCard = card;
      return;
    }

    // SECOND CARD
    secondCard = card;
    lock = true;

    const img1 = firstCard.querySelector("img").src;
    const img2 = secondCard.querySelector("img").src;

    // 💜 MATCH
    if (img1 === img2) {

      resetCards();
      checkWin();

    }

    // ❌ NOT MATCH
    else {

      setTimeout(() => {

        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        resetCards();

      }, 800);
    }
  });

  board.appendChild(card);
});

// 💜 RESET
function resetCards() {

  firstCard = null;
  secondCard = null;
  lock = false;

}

// 💜 CHECK WIN
function checkWin() {

  const allCards = document.querySelectorAll(".card");

  const allFlipped = [...allCards].every(card =>
    card.classList.contains("flipped")
  );

  if (allFlipped) {

    setTimeout(() => {

      modal.style.display = "flex";

    }, 500);
  }
}

// 💜 CLOSE MODAL
function closeModal() {

  modal.style.display = "none";

}