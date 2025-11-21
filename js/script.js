// let dot = document.querySelector(".upperdot");
// let dot1 = document.querySelector(".upperdot1");
// let dot2 = document.querySelector(".upperdot2");
// let dot3 = document.querySelector(".upperdot3");
// let dot4 = document.querySelector(".upperdot4");
// dot.addEventListener("click", () => {
//     document.documentElement.style.setProperty('--skin-color', '#1854b4');
// });
// dot1.addEventListener("click", () => {
//     document.documentElement.style.setProperty('--skin-color', '#f021b2');
// });
// dot2.addEventListener("click", () => {
//     document.documentElement.style.setProperty('--skin-color', '#ec1839');
// });
// dot3.addEventListener("click", () => {
//     document.documentElement.style.setProperty('--skin-color', '#fa5b0f');
// });
// dot4.addEventListener("click", () => {
//     document.documentElement.style.setProperty('--skin-color', '#37b182');
// });
const colorDots = [
    { selector: ".upperdot", color: "#1854b4" },
    { selector: ".upperdot1", color: "#f021b2" },
    { selector: ".upperdot2", color: "#ec1839" },
    { selector: ".upperdot3", color: "#fa5b0f" },
    { selector: ".upperdot4", color: "#37b182" }
  ];
  
  colorDots.forEach(({ selector, color }) => {
    const dot = document.querySelector(selector);
    if(dot){
      dot.addEventListener("click", () => {
        document.documentElement.style.setProperty('--skin-color', color);
      });
    }
    
  });
  


let gear=document.querySelector(".gear");
let colors=document.querySelector(".colors-container");
gear.addEventListener("click", () => {
    if (colors.style.display === "block") {
        colors.style.display = "none";
    } else {
        colors.style.display = "block";

    }
});
let toggler=document.querySelector(".nav-toggler span");
let nav=document.querySelector(".aside");
let htm=document.querySelector(".main-content");
toggler.addEventListener("click",()=>{  
    if (nav.style.display==="flex") {
        nav.style.display="none";
    } else {
        nav.style.display="flex";
    }
})
htm.addEventListener("click",()=>{ 
    if (nav.style.display==="flex") {
        nav.style.display="none";
    }
});



window.addEventListener('scroll', () => {
    if (colors.style.display === "block") {
        colors.style.display = "none";
    }
});



// const navItems = document.querySelectorAll('.nav-item');
// const sections = document.querySelectorAll('section');


// navItems.forEach((item)=>{
//     item.addEventListener("click",()=>{
//         navItems.forEach((i)=>{
//             i.classList.remove('active');
//         })
//         item.classList.add('active');

//     });

// });






// let currentActiveId = null;
// let isClickScrolling = false;

// // Handle nav item click
// navItems.forEach(item => {
//   item.addEventListener('click', (e) => {
//     e.preventDefault();

//     const targetId = item.getAttribute('href').slice(1);
//     const targetSection = document.getElementById(targetId);

//     if (targetSection) {
//       isClickScrolling = true;

//       targetSection.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start'
//       });

//       navItems.forEach(i => i.classList.remove('active'));
//       item.classList.add('active');

//       setTimeout(() => {
//         isClickScrolling = false;
//       }, 800);
//     }
//   });
// });

// const observer = new IntersectionObserver(
//     (entries) => {
//       if (isClickScrolling) return;
  
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           const id = entry.target.id;
  
//           if (id !== currentActiveId) {
//             currentActiveId = id;
  
//             navItems.forEach(link => {
//               link.classList.remove('active');
//               if (link.getAttribute('href').slice(1) === id) {
//                 link.classList.add('active');
//               }
//             });
//           }
//         }
//       });
//     },
//     {
//       threshold: 0.4, // slightly lower
//       rootMargin: '0px 0px -40% 0px'
//     }
//   );
  

// // Start observing each section
// sections.forEach(section => observer.observe(section));









