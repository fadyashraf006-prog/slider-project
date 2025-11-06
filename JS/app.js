var closeButton= document.getElementById('close')
var nextBtn=document.getElementById('next')
var perviousBtn=document.getElementById('pervious')
var sliderModel=document.querySelector('.slider-model')
var sliderImage= document.querySelectorAll('.slide img')
var sliderContent= document.querySelector('.slide-content img')

var seclectindex= -1;
closeButton.addEventListener('click',function(){

    sliderModel.classList.replace('d-flex','d-none');
})

nextBtn.addEventListener('click',function(){
    seclectindex =seclectindex +1
    if (seclectindex > sliderImage.length -1) {
        seclectindex =0
        
    }
    var image = sliderImage[++seclectindex]
    sliderContent.src=image.src
})

perviousBtn.addEventListener('click',function(){
    seclectindex=seclectindex-1;
    if (seclectindex < 0 ) {
        seclectindex = sliderImage.length -1;
        
    }
   var image=sliderImage[seclectindex -1]
    sliderContent.src= image.src

})
 
for (let index = 0; index < sliderImage.length; index++) {
    var slider = sliderImage[index];
    slider.addEventListener('click',function(e){
       sliderModel.classList.replace('d-none','d-flex');
        sliderContent.src = e.target.src
        seclectindex= index;

       console.log(seclectindex);
       
    })
    
}
