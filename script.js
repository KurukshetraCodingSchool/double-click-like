let icon = document.querySelector("i");
let dil =  document.querySelector("#dil")

icon.addEventListener('dblclick',()=>{
     
    icon.innerHTML = `<i class="ri-heart-fill"></i>`;
    icon.classList.remove("ri-heart-line");
    icon.style.color = "red";
    dil.style.opacity = "0.8";
    setTimeout(()=>{
      dil.style.opacity = "0";  
    },2000)
})