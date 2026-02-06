let imgs=['imgs/2.jpg','imgs/ks.jpg',"imgs/9.jpg","imgs/jk.jpg"]
const slide=document.getElementById("slide")
let prev=document.getElementById("prev")
let next=document.getElementById("next")
let img=document.getElementById("img")
let stop=document.getElementById("stop")
let index=0
function nextImage(){
    index++
    if(index>=imgs.length){
        index=imgs.length-1
    }
    img.src=imgs[index]
}
function previousImage(){
    index--
    if(index<0){
        index=0
    }
    img.src=imgs[index]
}
let interval=0;
function slideShow(){
    interval=setInterval(()=>{
        index++
        if(index>=imgs.length){
            index=0
        }
        img.src=imgs[index]
    }
    ,2000)
}
function stops(){
    clearInterval(interval)
}