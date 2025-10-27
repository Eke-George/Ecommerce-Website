let cart = document.querySelector(".cart")
let box = document.querySelector(".my_cart")
let card1 = document.querySelector(".a")
let card2 = document.querySelector(".b")
let card3 = document.querySelector(".c")
let card4 = document.querySelector(".d")
let card5 = document.querySelector(".e")
let card6 = document.querySelector(".f")
let card7 = document.querySelector(".g")
let card8 = document.querySelector(".h")
let card9 = document.querySelector(".i")
let card10 = document.querySelector(".j")
let card11 = document.querySelector(".k")
let card12 = document.querySelector(".l")
let btn1 = document.querySelector(".btn1")
let btn2 = document.querySelector(".btn2")
let btn3 = document.querySelector(".btn3")
let btn4 = document.querySelector(".btn4")
let btn5 = document.querySelector(".btn5")
let btn6 = document.querySelector(".btn6")
let btn7 = document.querySelector(".btn7")
let btn8 = document.querySelector(".btn8")
let btn9 = document.querySelector(".btn9")
let btn10 = document.querySelector(".btn10")
let btn11 = document.querySelector(".btn11")
let btn12 = document.querySelector(".btn12")
let cart_counter = document.querySelector(".inpu")
let carted = document.querySelector(".mycart")
let menu = document.querySelector(".menu-btn")
let hidden_menu = document.querySelector(".my_menu")
let body = document.querySelector(".content")
let body1 = document.querySelector(".sec")
let body2 = document.querySelector(".Heading")
let total = document.querySelector(".totall")
let total_cart = 0

cart.addEventListener("click", ()=>{
    // box.style.display == "none"?box.style.display = "block":box.style.display = "none"
    if(box.style.display == "none"){
        box.style.display = "block"
    }
    else{
        box.style.display = "none"
    }
    // box.style.display = "block"
})


menu.addEventListener("click", ()=>{
    if(hidden_menu.style.display == "none"){
        hidden_menu.style.display = "block"
    }
    else{
        hidden_menu.style.display = "none"
    }
})
body.addEventListener("click",()=>{
    hidden_menu.style.display = "none"
    box.style.display = "none"
})
body1.addEventListener("click",()=>{
    hidden_menu.style.display = "none"
    box.style.display = "none"
})
body2.addEventListener("click",()=>{
    hidden_menu.style.display = "none"
    box.style.display = "none"
})


card1.addEventListener("click", ()=>{
    let img_link = (card1.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card1.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    console.log(img_src)
    let description = card1.nextSibling.nextSibling.innerText
    let title = card1.nextSibling.parentElement.children[2].innerText
    let price = (card1.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card1", JSON.stringify(card1obj))
    location.href ="card1.html"

    

    
})
card2.addEventListener("click", ()=>{
    let img_link = (card2.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card2.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card2.nextSibling.nextSibling.innerText
    let title = card2.nextSibling.parentElement.children[2].innerText
    let price = (card2.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card2", JSON.stringify(card1obj))
    location.href = `card2.html`
})
card3.addEventListener("click", ()=>{
    let img_link = (card3.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card3.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card3.nextSibling.nextSibling.innerText
    let title = card3.nextSibling.parentElement.children[2].innerText
    let price = (card3.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card3", JSON.stringify(card1obj))
    location.href = `card3.html`
})
card4.addEventListener("click", ()=>{
    let img_link = (card4.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card4.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card4.nextSibling.nextSibling.innerText
    let title = card4.nextSibling.parentElement.children[2].innerText
    let price = (card4.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card4", JSON.stringify(card1obj))
    location.href = `card4.html`
})
card5.addEventListener("click", ()=>{
    let img_link = (card5.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card5.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card5.nextSibling.nextSibling.innerText
    let title = card5.nextSibling.parentElement.children[2].innerText
    let price = (card5.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card5", JSON.stringify(card1obj))
    location.href = `card5.html`
})
card6.addEventListener("click", ()=>{
    let img_link = (card6.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card6.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card6.nextSibling.nextSibling.innerText
    let title = card6.nextSibling.parentElement.children[2].innerText
    let price = (card6.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card6", JSON.stringify(card1obj))
    location.href = `card6.html`
})
card7.addEventListener("click", ()=>{
    let img_link = (card7.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card7.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card7.nextSibling.nextSibling.innerText
    let title = card7.nextSibling.parentElement.children[2].innerText
    let price = (card7.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card7", JSON.stringify(card1obj))
    location.href =`card7.html`
})
card8.addEventListener("click", ()=>{
    let img_link = (card8.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card8.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card8.nextSibling.nextSibling.innerText
    let title = card8.nextSibling.parentElement.children[2].innerText
    let price = (card8.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card8", JSON.stringify(card1obj))
    location.href = `card8.html`
})
card9.addEventListener("click", ()=>{
    let img_link = (card9.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card9.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card9.nextSibling.nextSibling.innerText
    let title = card9.nextSibling.parentElement.children[2].innerText
    let price = (card9.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card9", JSON.stringify(card1obj))
    location.href = `card9.html`
})
card10.addEventListener("click", ()=>{
    let img_link = (card10.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card10.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card10.nextSibling.nextSibling.innerText
    let title = card10.nextSibling.parentElement.children[2].innerText
    let price = (card10.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card10", JSON.stringify(card1obj))
    location.href = `card10.html`
})
card11.addEventListener("click", ()=>{
    let img_link = (card11.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card11.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card11.nextSibling.nextSibling.innerText
    let title = card11.nextSibling.parentElement.children[2].innerText
    let price = (card11.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card11", JSON.stringify(card1obj))
    location.href = `card11.html`
})
card12.addEventListener("click", ()=>{
    let img_link = (card12.children[0].src.split("/")[3]).concat(["/"])
    let img_src = (img_link.concat((card12.children[0].src.split("/")[4])))
    // localStorage.setItem(`${img_src}`,img_src)
    let description = card12.nextSibling.nextSibling.innerText
    let title = card12.nextSibling.parentElement.children[2].innerText
    let price = (card12.nextSibling.parentElement.children[3].children[0].innerText.split("$")[1])
    let card1obj = {
        imgsource :img_src ,
        description : description,
        price : price,
        title : title,

    }
    localStorage.setItem("card12", JSON.stringify(card1obj))
    location.href = `card12.html`
})



function atc1(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn1.parentElement.children[0].innerText.split("$")[1])
    let title = (btn1.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    
    carted.appendChild(div)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
    
    
}

function atc2(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn2.parentElement.children[0].innerText.split("$")[1])
    let title = (btn2.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc3(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn3.parentElement.children[0].innerText.split("$")[1])
    let title = (btn3.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc4(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn4.parentElement.children[0].innerText.split("$")[1])
    let title = (btn4.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc5(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn5.parentElement.children[0].innerText.split("$")[1])
    let title = (btn5.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc6(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn6.parentElement.children[0].innerText.split("$")[1])
    let title = (btn6.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc7(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn7.parentElement.children[0].innerText.split("$")[1])
    let title = (btn7.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc8(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn8.parentElement.children[0].innerText.split("$")[1])
    let title = (btn8.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc9(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn9.parentElement.children[0].innerText.split("$")[1])
    let title = (btn9.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc10(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn10.parentElement.children[0].innerText.split("$")[1])
    let title = (btn10.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc11(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn11.parentElement.children[0].innerText.split("$")[1])
    let title = (btn11.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}
function atc12(){
    let cart_numbers  = cart_counter.value
    cart_counter.value = parseFloat(cart_numbers) + 1
    let price = (btn12.parentElement.children[0].innerText.split("$")[1])
    let title = (btn12.parentElement.parentElement.children[2].innerText)
    console.log(title)
    console.log(price)
    let div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `<div class = "title">${title}</div><div class = "price">${price}</div>`
    carted.appendChild(div)
    console.log(carted)
    total.innerHTML =`${parseFloat(total.innerHTML) + parseFloat(price)
    }`
    localStorage.setItem("Amount", total.innerHTML)
}