var guessnum=document.getElementById("guessnum")
var result=document.getElementById("result")
var randomnum=Math.floor(Math.random()*10)+1
var score=document.getElementById("score")
var totalscore=10

function check(){

    var enterednum=guessnum.value 
    if(randomnum==enterednum){
        console.log("Right You Won");
        result.textContent="Right You Won the Game"
         result.style.color="green"
    }
    else{
        totalscore=totalscore-1
        score.textContent="score : "+totalscore
        console.log("Wrong");
        result.textContent="Wrong"
        result.style.color="red"
        
    }
}