
const image1=document.getElementById("image1");
const images=["image1.jpg","image2.jpg","image3.jpg"]
let index=0;


function showImage(index){
    image1.src=images[index];
}
showImage(index);
setInterval(()=>{
    index=(index+1)%images.length;
    showImage(index);
},4000)

const prev=document.getElementById("prev");
const next=document.getElementById("next");

next.addEventListener("click",()=>{
    index=(index+1)%images.length;
    showImage(index);
})
prev.addEventListener("click",()=>{
    // index=(index-1+images.length)%images.length;
    // showImage(index);
    if(index>0){
        index--;
    }
    else{
        index=images.length-1;
    }
    showImage(index);

})