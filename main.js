img=""
status1=""
object=[]
var ob1x,ob1y,ob1w,ob1h,ob1l
function preload(){
    img=loadImage('img.png')
}

function setup(){
    canvas=createCanvas(650,450)
    canvas.center()
    objectDetector=ml5.objectDetector('cocossd',modelLoaded)
}
function modelLoaded(){
    console.log('model loaded')
    objectDetector.detect(img,gotResult)

}
function gotResult(error,result){
    if(error){
        console.log(error)
    }
    object=result
    console.log(object)




}
function draw(){
    image(img,0,0,650,450)
   if(status1!=""){
    for(i=0;i<object;i++){
        document.getElementById("status").innerHTML="Status: Objects detected"
        text(object[i].label,object[i].x,object[i].y)
        rect(object[i].x,object[i].y,object[i].width,object[i].height)

    }
   }
    
}