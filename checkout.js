let proceed = document.querySelector(".submit-btn")
let amount = document.querySelector(".amt")
let a =  document.querySelector(".a")
let b =  document.querySelector(".b")
let c =  document.querySelector(".c")
let d =  document.querySelector(".d")
let e =  document.querySelector(".e")
let f =  document.querySelector(".f")
let g =  document.querySelector(".g")
let h =  document.querySelector(".h")
let i =  document.querySelector(".i")
let j =  document.querySelector(".j")
let k =  document.querySelector(".k")
let l =  document.querySelector(".l")
proceed.addEventListener("click", (e)=>{
    e.preventDefault()
    if(a.value&&b.value&&c.value&&d.value&&e.value&&f.value&&g.value&&j.value&&i.value&&j.value&&k.value&&l.value != ""){

        alert("Order has been sucessfully placed")
        location.href = "index.html"
    }
    else{
        alert("Please Fill up the Form")
    }
})
let Amount = localStorage.getItem("Amount")
amount.value = Amount