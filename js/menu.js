/*======================================
  MENU
======================================*/

const menuContainer = document.querySelector(".menu-grid");

/*======================================
  DISPLAY PRODUCTS
======================================*/

function displayProducts(items){

    menuContainer.innerHTML = "";

    items.forEach(product => {

        menuContainer.innerHTML += `

<div class="food-card" data-category="${product.category}">

    <div class="food-image">

        <img src="${product.image}"
             alt="${product.name}"
             loading="lazy">

        ${product.popular ?
        `<span class="food-badge">
        الأكثر طلباً
        </span>` : ""}

    </div>

    <div class="food-content">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="food-bottom">

            <span class="price">

                ${product.price.toLocaleString()} د.ع

            </span>

            <button
                class="add-cart"
                data-id="${product.id}">

                <i class="fa-solid fa-cart-plus"></i>

                إضافة

            </button>

        </div>

    </div>

</div>

`;

    });

}

displayProducts(products);



/*======================================
  SEARCH PRODUCTS
======================================*/

const searchInput = document.getElementById("search");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value = searchInput.value.toLowerCase().trim();

const filtered = products.filter(product=>{

return product.name.toLowerCase().includes(value);

});

displayProducts(filtered);

});

}

/*======================================
  FILTER PRODUCTS
======================================*/

const filterButtons = document.querySelectorAll(".menu-filter button");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

const category = button.dataset.filter;

if(category==="all"){

displayProducts(products);

return;

}

const filtered = products.filter(product=>{

return product.category===category;

});

displayProducts(filtered);

});

});

/*======================================
  ADD TO CART
======================================*/

document.addEventListener("click",(e)=>{

const button = e.target.closest(".add-cart");

if(!button) return;

const id = button.dataset.id;

const product = products.find(item=>item.id===id);

if(!product) return;

addToCart(product);

});

/*======================================
  INITIALIZE
======================================*/

window.addEventListener("DOMContentLoaded",()=>{

displayProducts(products);

});

/*======================================
  SORT PRODUCTS
======================================*/

const sortSelect = document.getElementById("sort");

if(sortSelect){

sortSelect.addEventListener("change",()=>{

let sorted=[...products];

switch(sortSelect.value){

case "low":

sorted.sort((a,b)=>a.price-b.price);

break;

case "high":

sorted.sort((a,b)=>b.price-a.price);

break;

case "name":

sorted.sort((a,b)=>a.name.localeCompare(b.name,"ar"));

break;

default:

sorted=[...products];

}

displayProducts(sorted);

});

}

/*======================================
  NO PRODUCTS MESSAGE
======================================*/

function showNoProducts(){

if(menuContainer.children.length===0){

menuContainer.innerHTML=

<div class="no-products">

<i class="fa-solid fa-utensils"></i>

<h2>لا توجد منتجات</h2>

<p>

لا يوجد أي منتج يطابق عملية البحث.

</p>

</div>

;

}

}

/*======================================
  UPDATE MENU
======================================*/

const oldDisplayProducts = displayProducts;

displayProducts = function(items){

oldDisplayProducts(items);

showNoProducts();

};

/*======================================
  START
======================================*/

displayProducts(products);

console.log(

"Menu Loaded Successfully."

);

