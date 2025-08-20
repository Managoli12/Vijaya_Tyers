let search = document.querySelector('.search-box');

document.querySelector('#search-icon').onclick = () =>{
    search.classList.toggle('active');
    menu.classList.remove('active');
}


let menu = document.querySelector('.navbar');
document.querySelector('#menu-icon').onclick = () => {
    menu.classList.toggle('active');
};


window.onscroll=()=>{
     menu.classList.remove('active');
    search.classList.remove('active');
}
//Header 
let header = document.querySelector('header');

window.addEventListener('scroll',()=>{
    header.classList.toggle('shadow', window.scrollY >0)
});

function scrollCarousel(direction) {
  const carousel = document.getElementById('brandCarousel');
  const scrollAmount = 300;
  carousel.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  }); 
}
//Feedback form//
  function openFeedbackModal() {
    document.getElementById("feedbackModal").style.display = "block";
  }

  function closeFeedbackModal() {
    document.getElementById("feedbackModal").style.display = "none";
  }

  // Optional: Close modal when clicking outside
  window.onclick = function(event) {
    var modal = document.getElementById("feedbackModal");
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }
