// ELEMENTS
const burgerButton = document.querySelector(".burger-btn-wrapper");
const header = document.querySelector(".header");
const headerNav = document.querySelector(".header-nav");
const navLinks = document.querySelectorAll(".nav-link");

// TOGGLE NAVBAR MENU WHEN WE CLICK BURGER BUTTON
burgerButton.addEventListener("click", () => {
  burgerButton.classList.toggle("open-btn");
  headerNav.classList.toggle("open-list");
});


navLinks.forEach((link)=>{
  link.addEventListener('click', ()=>{
    burgerButton.classList.remove("open-btn")
    headerNav.classList.remove("open-list")
  })
})

navLinks.forEach((link)=>{
  link.addEventListener("click", function (e){
    e.preventDefault();

  const targetId= this.getAttribute("href").substring(1);
  const sectiontargets =document.getElementById(targetId)
  
  const haderHight = parseInt(window.getComputedStyle(header).height)

  window.scroll({
    top:sectiontargets.offsetTop-haderHight,
    behavior:"smooth"    

  }); 

  });
});