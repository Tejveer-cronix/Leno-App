const nav = document.querySelector('.navbar__menu-list');
const menus = document.querySelector('#menu-toggle');

menus.addEventListener('click', () => {
  nav.classList.toggle('active');
  menus.classList.toggle('bx-x');
//   menus.innerHTML="&#x2715;"

  

//   if (menus.innerHTML === '☰' || menus.innerHTML === '&#9776;') {
//     menus.innerHTML = '✖'; // cross
//   } else {
//     menus.innerHTML = '☰'; // hamburger
//   }


});


window.addEventListener('scroll' ,function(){
   const navbar=this.document.querySelector('.navbar');
   if(this.window.scrollY > 0) {
    navbar.classList.add('navbar--scroll');
   } else{
     navbar.classList.remove('navbar--scroll');
   }
})




