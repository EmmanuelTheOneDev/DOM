// const PRODUCT_URL = "http://dummyjson.com/products";


// setTimeout(() => {
//     console.log("Two seconds.....")
// }, 1000);

// function getProducts(url){
//     fetch(url)
//     .then((response)=>{
//         console.log(response);
//         return response.json();
//     })
//     .then((data)=>{
//         console.log(data);
//         localStorage.setItem("data", data);
//     })
//     .catch((error)=>{console.log(error)})
// }

// getProducts(PRODUCT_URL);

// console.log("print....");

// function getName(name){
//     console.log(name);
// }

// getName("chinedu");

// async function getProducts(url){
//     try{
//         let response = await fetch(url);
//         let data = await response.json();
//         displayProducts(data.products);
//     }catch(error){
//         console.log(error);
//     }
// }

// const mainContainer = document.querySelector(".main-container");

// function displayProducts(products){

//     products.forEach((product)=> {
//         const {description, price, image} = product;

//         mainContainer.innerHTML += `
//             <div class="product">
//                 <img src="${image}" alt="headphones" >
//                 <p>${description}</p>
//                 <h4>&dollar; ${price}</h4>
//             </div>
//         `;
//     });

// }

// let item = []

// const FAKE_STORE = "https://fakestoreapi.com/products";


// getStoreProducts(FAKE_STORE);

// async function getStoreProducts(url) {
//     try{
//         let response = await fetch(url);
//         let data = await response.json();
//         displayProducts(data)
//         save(data.description, data.price, data.image)
//         console.log(data);
//     }
//     catch(error){
//         console.log(error)
//     }
// }

// function save(description,price,image){
//     product = {
//         "description": description,
//         "price": price,
//         "image": image
//     }

//     item.push(product)
//     localStorage.setItem(JSON.stringify(item));
// }

// function load(){

// }


const mainContainer = document.querySelector(".main-container");
const FAKE_STORE = "https://fakestoreapi.com/products";
// const STORAGE_KEY = "store_products";

function displayProducts(products) {
    mainContainer.innerHTML = products.map(({ title, description, price, image }) => `
        <div class="product">
            <img src="${image}" alt="${title}">
            <h3>${title}</h3>
            <p>${description}</p>
            <h4>&dollar; ${price}</h4>
        </div>
    `).join("");
}

function save(products) {
    const simplifiedItems = products.map(({ description, price, image }) => ({
        description,
        price,
        image
    }));
    localStorage.setItem(JSON.stringify(simplifiedItems));
}

function load() {
    const cachedData = localStorage.getItem();
    return cachedData ? JSON.parse(cachedData) : null;
}

async function initStore() {
    
    const cachedProducts = load();
    if (cachedProducts) {
        displayProducts(cachedProducts);
        return;
    }

    try {
        const response = await fetch(FAKE_STORE);
        const data = await response.json();
        displayProducts(data);
        save(data);
    } catch (error) {
        console.error("Failed to fetch products:", error);
    }
}

initStore();
