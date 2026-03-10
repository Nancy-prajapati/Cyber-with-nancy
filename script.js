document.getElementById("imageInput").onchange = function(event){

var reader = new FileReader();

reader.onload = function(){

document.getElementById("preview").src = reader.result;

}

reader.readAsDataURL(event.target.files[0]);

}
document.getElementById("fileInput").onchange = function(e){

var file = e.target.files[0];

var size = file.size / 1024;

document.getElementById("size").innerText =
"File Size: " + size.toFixed(2) + " KB";

}
function openImage(src){

document.getElementById("popup").style.display="flex";
document.getElementById("popup-img").src=src;

}

function closeImage(){

document.getElementById("popup").style.display="none";

}
document.getElementById("upload").onchange=function(e){

var reader=new FileReader();

reader.onload=function(){

document.getElementById("preview").src=reader.result;

}

reader.readAsDataURL(e.target.files[0]);

}
document.getElementById("resizeInput").onchange=function(e){

var file=e.target.files[0];

var reader=new FileReader();

reader.onload=function(event){

var img=new Image();

img.onload=function(){

var canvas=document.getElementById("canvas");

var ctx=canvas.getContext("2d");

var w=document.getElementById("width").value;
var h=document.getElementById("height").value;

canvas.width=w;
canvas.height=h;

ctx.drawImage(img,0,0,w,h);

}

img.src=event.target.result;

}

reader.readAsDataURL(file);

}
document.getElementById("watermarkImage").onchange=function(e){

var reader=new FileReader();

reader.onload=function(event){

var img=new Image();

img.onload=function(){

var canvas=document.getElementById("watermarkCanvas");

var ctx=canvas.getContext("2d");

canvas.width=img.width;
canvas.height=img.height;

ctx.drawImage(img,0,0);

var text=document.getElementById("watermarkText").value;

ctx.font="40px Arial";
ctx.fillStyle="white";
ctx.fillText(text,20,50);

}

img.src=event.target.result;

}

reader.readAsDataURL(e.target.files[0]);

}