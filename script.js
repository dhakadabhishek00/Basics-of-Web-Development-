function showAlert() {
  alert("Hello! Button clicked.");
}
let Btn=document.querySelector(".Btn");
console.log(Btn.textContent);
Btn.addEventListener("click",()=>{
      alert("clicked");
})


