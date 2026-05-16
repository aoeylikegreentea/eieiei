const questions = [
  {
    q: "วันแรกที่เราคุยกันคือเดือนไหน",
    a: "พฤษภาคม",
    gif: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGRtOXpibHE5cndub2RndmJoY3VncnoyNTB1enNnMjk5eGU3Y2xnOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/QlawjswgA8QRmlCpYJ/giphy.gif"
  },
  {
    q: "ใครทักก่อน",
    a: "เธอ",
    gif: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3V6em1taGozd2RjOHIzeGVlcWl5MzZ2MG8yNXhhd2l6enJkcWJnMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/3Ww0f8MGV5FGGZ1iq9/giphy.gif"
  },
  {
    q: "ร้านที่ไปกินด้วยกันครั้งแรก",
    a: "หมูกระทะ",
    gif: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bTh0dWl0Ym9jNmZ0a3VtcG95ajJmenVmOHUyZm04cXI3a293ZmwwdyZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/4EnvCxGcir6jxq5N1N/giphy.gif"
  },
  {
    q: "เพลงที่ชอบฟังด้วยกัน",
    a: "abcdef",
    gif: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3OXRyOG12eTdlamg4c2ExYnd1MWpuOHZnbTY4b3JjM2FxNjV3ZW54NiZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/q7Csz8VNSrUTMfFAmh/giphy.gif"
  },
  {
    q: "คนที่น่ารักที่สุดคือใคร",
    a: "เธอ",
    gif: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3OXRyOG12eTdlamg4c2ExYnd1MWpuOHZnbTY4b3JjM2FxNjV3ZW54NiZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/QMTO158YkLvjZINck0/giphy.gif"
  }
];

let current =
Number(localStorage.getItem("current")) || 0;

const question =
document.getElementById("question");

const questionGif = 
document.getElementById("question-gif");

const answer =
document.getElementById("answer");

const statusText =
document.getElementById("status");

const pieces =
document.querySelectorAll(".piece");

function loadQuestion(){

  question.innerText =
  questions[current].q;

  // โหลดรูป GIF
  questionGif.src = 
  questions[current].gif;

  pieces.forEach((p,index)=>{

    if(index < current){
      p.classList.add("active");
    }

  });

}

loadQuestion();

function checkAnswer(){

  if(
    answer.value.trim()
    === questions[current].a
  ){

    pieces[current]
    .classList.add("active");

    current++;

    localStorage.setItem(
      "current",
      current
    );

    statusText.innerText =
    "ถูกต้อง ✨";

    if(current >= questions.length){

      setTimeout(()=>{
        window.location.href =
        "reward.html";
      },1000);

    }else{

      setTimeout(()=>{
        loadQuestion();
        answer.value = "";
        statusText.innerText = "";
      },1000);

    }

  }else{

    statusText.innerText =
    "ผิดงับ 🥲";

  }

}