const resumeBtns=document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn,idx)=>{
btn.addEventListener('click',()=>{
    const resumDetails = document.querySelectorAll('.resume-details');
    resumeBtns.forEach(btn => {
        btn.classList.remove('active');
    
    });
     btn.classList.add('active');
     resumDetails.forEach(detail => {
        detail.classList.remove('active');
    
    });
    resumDetails[idx].classList.add('active');

});
});
 const menuIcon = document.querySelector("#menu-icon");
  const navbar = document.querySelector(".navbar");

  // لما نضغط على الأيقونة
  menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x"); // يغير شكل الايقونة
    navbar.classList.toggle("active"); // يفتح/يقفل القائمة
  });

  // لما نضغط على أي لينك جوه القائمة في الموبايل -> يقفل القائمة
  document.querySelectorAll(".navbar ul li a").forEach(link => {
    link.addEventListener("click", () => {
      menuIcon.classList.remove("bx-x");
      navbar.classList.remove("active");
    });
  });
const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');

let index=0;

const activePortfolio = ()=>{
    const imgSlide = document.querySelector('.portfolio-carousel .img-slide');
    imgSlide.computedStyleMap.transform =`translateX(calc(${index* -100}% - ${index*2}rem))`;
}
arrowRight.addEventListener('click',() =>{
    if(index<3){
        index++;
    }
    else{
        index=4;
    }
    activePortfolio();
});
arrowLeft.addEventListener('click',() =>{
    if(index>1){
        index--;
    }
    else{
        index=0;
    }
    activePortfolio();
});
