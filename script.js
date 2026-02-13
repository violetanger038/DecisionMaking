let random = Math.floor(Math.random()*5+1)
console.log(random);
if (random==5 || random==4){
   console.log("Equal to 4 or 5")}
else if (random == 3 || random==2){
    console.log("Equal to 3 or 2"); 
}
else {
    console.log("Equal to 1");
}
if (random!==3){
    console.log("NOT equal to 3");
}
if (random !==3 && random!==5){
    console.log("NOT equal to 3 AND not equal to 5");   
}
if (random==2 || random==4){
    console.log("Equal to 2 OR equal to 4");   
}