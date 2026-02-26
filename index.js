


const box = document.querySelector(".box")
const burgerBtn = document.querySelector(".burger")
const productsEl = document.querySelector(".products")
let isOpen = false

burgerBtn.addEventListener("click", () => {
    if (isOpen) {
        box.style.transform = "translateX(-1000px)"
    } else {
        box.style.transform = "translateX(0)"
    }

    isOpen = !isOpen
})

let basket = 0
const getProducts = async () => {
    try{
       const res = await axios.get("https://fakestoreapi.com/products")
        res.data.forEach(el => {
            productsEl.innerHTML += `
                    <div style="width: 300px">
                    <img src="${el.image}"/>
                <div>${el.title}</div>
                </div>
            `
        })
    }catch(e){
        console.log(e.message)
    }
}

getProducts()