

let quotebtn = document.querySelector("#quotebtn")
let text = document.querySelector("#text")
let author = document.querySelector("#author")
let quoteArray=[{text:"The best and most beutiful things in the world cannot be seen or even touched - they must be felt with the heart.",author:"~Helen Keller~"
},
{
   text:"hellow my name is Salim", author:"Salim"
},
{
   text:"Good Morning", author:"Noha"
}

]

quotebtn= addEventListener("click",function() {
    let quoteR= Math.floor(Math.random() * quoteArray.length)

    text.innerHTML = `"${quoteArray[quoteR].text}"`
    author.innerHTML = `"${quoteArray[quoteR].author}"`
}
)

/*second section*/

// let images = [
//   "./Assist/5.jpg",
//   "img2.jpg",
//   "img3.jpg"
// ];

// let currentIndex = 0;

// function openModal(index) {
//   currentIndex = index;
//   document.getElementById("modal").style.display = "flex";
//   document.getElementById("modalImg").src = images[currentIndex];
// }

// function closeModal() {
//   document.getElementById("modal").style.display = "none";
// }

// function changeSlide(direction) {
//   currentIndex += direction;

//   if (currentIndex < 0) {
//     currentIndex = images.length - 1;
//   }

//   if (currentIndex >= images.length) {
//     currentIndex = 0;
//   }

//   document.getElementById("modalImg").src = images[currentIndex];
// }
// ----------------------------------------------------------------------------------------

let images = [
  "./Assist/4 (1).jpg",
  "./Assist/5.jpg",
  "./Assist/7.jpg",
  "./Assist/8.jpg",
  "./Assist/hefa.jpg",
  "./Assist/9.jpg",
];

let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modalImg").src = images[currentIndex];
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function changeSlide(direction) {
  currentIndex += direction;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  document.getElementById("modalImg").src = images[currentIndex];
}



document.getElementById('prev').addEventListener('click', () => {
currentIndex = (currentIndex - 1 + photos.length) % photos.length;
showImage();
});



document.getElementById('next').addEventListener('click', () => {
currentIndex = (currentIndex + 1) % photos.length;
showImage();
});


