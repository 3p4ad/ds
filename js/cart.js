/*======================================
  CART
======================================*/

let cart = JSON.parse(

localStorage.getItem("cart")

) || [];

const cartCount = document.getElementById("cart-count");

/*======================================
  SAVE CART
======================================*/

function saveCart(){

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

updateCartCount();

}

/*======================================
  CART COUNT
======================================*/

function updateCartCount(){

cartCount.innerText = cart.reduce(

(total,item)=> total + item.quantity,

0

);

}

/*======================================
  ADD PRODUCT
======================================*/

document.querySelectorAll(".add-cart")

.forEach(button=>{

button.addEventListener("click",()=>{

const card = button.closest(".food-card");

const product={

id:Date.now(),

name:card.querySelector("h3").innerText,

price:parseInt(

card.querySelector(".price")

.innerText.replace(/\D/g,'')

),

image:card.querySelector("img").src,

quantity:1

};

addToCart(product);

});

});

/*======================================
  ADD TO CART
======================================*/

function addToCart(product){

const exist = cart.find(

item=>item.name===product.name

);

if(exist){

exist.quantity++;

}else{

cart.push(product);

}

saveCart();

showToast(

"تمت إضافة المنتج إلى السلة"

);

}









/*======================================
  CART ELEMENTS
======================================*/

const cartItems = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");

/*======================================
  RENDER CART
======================================*/

function renderCart(){

if(!cartItems) return;

cartItems.innerHTML = "";

cart.forEach((item,index)=>{

cartItems.innerHTML += `

<div class="cart-item">

    <img src="${item.image}" alt="${item.name}">

    <div class="cart-info">

        <h4>${item.name}</h4>

        <span>${item.price.toLocaleString()} د.ع</span>

    </div>

    <div class="cart-qty">

        <button onclick="decreaseQty(${index})">

            -

        </button>

        <span>${item.quantity}</span>

        <button onclick="increaseQty(${index})">

            +

        </button>

    </div>

    <button
        class="remove-item"
        onclick="removeItem(${index})">

        <i class="fa-solid fa-trash"></i>

    </button>

</div>

`;

});

updateTotal();

}

/*======================================
  TOTAL
======================================*/

function updateTotal(){

if(!cartTotal) return;

let total = 0;

cart.forEach(item=>{

total += item.price * item.quantity;

});

cartTotal.innerText =

total.toLocaleString() + " د.ع";

}









/*======================================
  INCREASE QUANTITY
======================================*/

function increaseQty(index){

    cart[index].quantity++;

    saveCart();

    renderCart();

}

/*======================================
  DECREASE QUANTITY
======================================*/

function decreaseQty(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    saveCart();

    renderCart();

}

/*======================================
  REMOVE ITEM
======================================*/

function removeItem(index){

    cart.splice(index,1);

    saveCart();

    renderCart();

    showToast("تم حذف المنتج من السلة");

}

/*======================================
  CLEAR CART
======================================*/

function clearCart(){

    cart = [];

    saveCart();

    renderCart();

    showToast("تم تفريغ السلة");

}

/*======================================
  INITIAL LOAD
======================================*/

updateCartCount();

renderCart();










/*======================================
  SEND ORDER TO WHATSAPP
======================================*/

const whatsappNumber = "9647830929916";

function sendOrder(){

    if(cart.length === 0){

        showToast("السلة فارغة");

        return;

    }

    const customerName =
        document.getElementById("customer-name")?.value || "";

    const customerPhone =
        document.getElementById("customer-phone")?.value || "";

    const customerAddress =
        document.getElementById("customer-address")?.value || "";

    const customerNotes =
        document.getElementById("customer-notes")?.value || "";

    let total = 0;

    let message =`
🍽️ *طلب جديد*

`;

    message +=`
👤 الاسم: ${customerName}

`;

    message +=`
📞 الهاتف: ${customerPhone}

`;

    message +=`
📍 العنوان: ${customerAddress}

`;

    message +=`
====================

`;

    cart.forEach(item=>{

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;

        message +=`
🍔 ${item.name}

الكمية: ${item.quantity}

السعر: ${item.price.toLocaleString()} د.ع

--------------------

`;

    });

    message +=`
💰 المجموع:

${total.toLocaleString()} د.ع

`;

    if(customerNotes){

        message +=`
📝 ملاحظات:

${customerNotes}

`;

    }

    const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url,"_blank");

}
















/*======================================
  TOAST NOTIFICATION
======================================*/

const toast = document.createElement("div");

toast.id = "toast";

document.body.appendChild(toast);

function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

/*======================================
  OPEN / CLOSE SIDE CART
======================================*/

const cartButton = document.getElementById("cart");

const sideCart = document.getElementById("side-cart");

const closeCart = document.getElementById("close-cart");

if(cartButton){

cartButton.addEventListener("click",()=>{

sideCart.classList.add("open");

});

}

if(closeCart){

closeCart.addEventListener("click",()=>{

sideCart.classList.remove("open");

});

}

/*======================================
  CLOSE WHEN CLICK OUTSIDE
======================================*/

document.addEventListener("click",(e)=>{

if(!sideCart) return;

if(

!sideCart.contains(e.target)

&&

!cartButton.contains(e.target)

){

sideCart.classList.remove("open");

}

});

/*======================================
  START
======================================*/

updateCartCount();

renderCart();