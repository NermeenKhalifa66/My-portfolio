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