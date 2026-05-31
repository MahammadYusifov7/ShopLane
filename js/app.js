let favorites = JSON.parse(localStorage.getItem("favorites")) || []

function toggleFavorite(id) {
    let product = products.find(item => item.id == id)

    let exists = favorites.find(item => item.id == id)

    if (exists) {
        favorites = favorites.filter(item => item.id != id)
    } else {
        favorites.push(product)
    }

    localStorage.setItem("favorites", JSON.stringify(favorites))
    updateFavoriteUI()
}

function updateFavoriteUI() {
    document.querySelectorAll(".fa-heart").forEach(icon => {
        let id = icon.getAttribute("data-id")

        let exists = favorites.find(item => item.id == id)

        if (exists) {
            icon.classList.remove("fa-regular")
            icon.classList.add("fa-solid", "text-red-500")
        } else {
            icon.classList.add("fa-regular")
            icon.classList.remove("fa-solid", "text-red-500")
        }
    })
}

function toggleWishlistModal() {
    let modal = document.getElementById("wishlistModal")

    modal.style.display === "block"
        ? modal.style.display = "none"
        : modal.style.display = "block"

    renderWishlist()
}

let wishlistContainer = document.getElementById("wishlistContainer")

function renderWishlist() {
    wishlistContainer.innerHTML = ""

    if (favorites.length === 0) {
        wishlistContainer.innerHTML = `
            <p class="text-center text-gray-500 py-10">
                Wishlist is empty ❤️
            </p>
        `
        return
    }

    favorites.forEach(item => {
        wishlistContainer.innerHTML += `
        <div class="flex items-center gap-4 py-4">

            <img src="${item.img}" class="w-16 h-16 object-cover rounded">

            <div class="flex-1">
                <h3 class="font-semibold text-sm">${item.title}</h3>
                <p class="text-[#009688] font-bold">$${item.price}</p>
            </div>

            <button onclick="removeFavorite(${item.id})"
                class="text-red-500 text-sm cursor-pointer">
                Remove
            </button>

        </div>
        `
    })
}

function removeFavorite(id) {
    favorites = favorites.filter(item => item.id != id)
    localStorage.setItem("favorites", JSON.stringify(favorites))
    renderWishlist()
}


function menucontrol() {
    let menubar = document.getElementById('menubar')
    menubar.style.left == '-100%' ? menubar.style.left = 0 : menubar.style.left = '-100%'
}

let fixmenu = document.getElementById('fixmenu')
window.addEventListener("scroll", function () {
    if (window.scrollY > window.innerHeight * 0.1) {
        fixmenu.classList.add('menubarfix')
    } else {
        fixmenu.classList.remove('menubarfix')
    }
})
let fixmenumobil = document.getElementById('fixmenumobil')
window.addEventListener("scroll", function () {
    if (window.scrollY > window.innerHeight * 0.1) {
        fixmenumobil.classList.add('menubarfix')
    } else {
        fixmenumobil.classList.remove('menubarfix')
    }
})

const products = [
    {
        id: '1',
        title: 'Man Gray Basic T-shirt',
        price: '10',
        img: 'https://readymadeui.com/images/product1.webp'
    },
    {
        id: '2',
        title: 'Man Black Basic Sweatshirt',
        price: '12',
        img: 'https://readymadeui.com/images/product7.webp'
    },
    {
        id: '3',
        title: 'Man Black Streetwear',
        price: '15',
        img: 'https://readymadeui.com/images/product5.webp'
    },
    {
        id: '4',
        title: 'Man Gray Streetwear',
        price: '14',
        img: 'https://readymadeui.com/images/product3.webp'
    },
    {
        id: '5',
        title: 'Woman Red Evening Gown',
        price: '25',
        img: 'https://readymadeui.com/images/fashion-img-1.webp'
    },
    {
        id: '6',
        title: 'Woman Green Evening Gown',
        price: '25',
        img: 'https://readymadeui.com/images/fashion-img-2.webp'
    },
    {
        id: '7',
        title: 'Woman Leather Jacket',
        price: '20',
        img: 'https://readymadeui.com/images/fashion-img-3.webp'
    },
    {
        id: '8',
        title: 'Woman Gray Streetwear',
        price: '12',
        img: 'https://readymadeui.com/images/fashion-img-4.webp'
    },
    {
        id: '9',
        title: 'Woman Black Coat',
        price: '34',
        img: 'https://readymadeui.com/images/fashion-img-5.webp'
    },
    {
        id: '10',
        title: 'Woman Blazer',
        price: '14',
        img: 'https://readymadeui.com/images/fashion-img-7.webp'
    },
    {
        id: '11',
        title: 'Man Navy Blue Sweatshirt',
        price: '10',
        img: 'https://assets.myntassets.com/h_1440,q_100,w_1080/v1/assets/images/7579188/2018/11/5/08a7b230-ee8f-46c0-a945-4e835a3c01c01541402833619-United-Colors-of-Benetton-Men-Sweatshirts-1271541402833444-1.jpg'
    },
    {
        id: '12',
        title: 'Man Black Sport Jacket',
        price: '15',
        img: 'https://assets.myntassets.com/h_1440,q_100,w_1080/v1/assets/images/2060340/2017/9/14/11505387708574-Puma-Men-Black-Solid-Sporty-Jacket-371505387708496-1.jpg'
    },
    {
        id: '13',
        title: 'Woman Black Leather Jacket',
        price: '18',
        img: 'https://assets.myntassets.com/h_1440,q_100,w_1080/v1/assets/images/3854721/2018/3/12/11520844673915-BARESKIN-Women-Black-Solid-Lightweight-Leather-Jacket-7761520844673718-1.jpg'
    },
    {
        id: '14',
        title: 'Woman Blue Solid Shirt Dress',
        price: '20',
        img: 'https://assets.myntassets.com/h_1440,q_100,w_1080/v1/assets/images/5649908/2018/5/10/6bfe80cd-2f55-42bc-aa7f-e0d6c9e2ac531525936414747-SASSAFRAS-Women-Blue-Solid-Shirt-Dress-3831525936414532-1.jpg'
    },
    {
        id: '15',
        title: 'Woman Floral Blush Mini Dress',
        price: '14',
        img: 'https://readymadeui.com/images/fashion-img-6.webp'
    },
    {
        id: '16',
        title: 'Woman Casual Dress',
        price: '18',
        img: 'https://readymadeui.com/images/fashion-img-9.webp'
    },
]

let clothings = document.getElementById('clothings')

clothings.innerHTML = products.map(item =>
    `
    <li class="bg-white flex flex-col h-full rounded-md border border-slate-200 shadow-sm relative">
        <a href="javascript:void(0)" class="rounded-md block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            <img src="${item.img}" alt="" class="w-full aspect-[12/18] bg-center bg-cover object-cover object-top" />
               <div class="p-4">
                  <h3 class="text-sm md:text-base font-semibold text-slate-900 line-clamp-2 ">
                     ${item.title}
                  </h3>
                  <p class="text-base mt-2 font-semibold text-slate-700">
                    $ ${item.price} 
                  </p>
                    <i data-id="${item.id}" onclick="toggleFavorite(${item.id})"
                    class="fa-regular fa-heart absolute top-3 right-3 text-xl cursor-pointer text-white hover:text-red-500">
                    </i>
               </div>
        </a>

        <div class="p-4 pt-2 mt-auto">
            <button onclick="addBasket(${item.id})" type="button" aria-label="Add Lexicon Luxe to cart"
                  class="w-full cursor-pointer text-sm px-3.5 py-2 font-semibold rounded-md bg-[#009688] hover:bg-[#014d45] text-white border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  Add to basket
            </button>
        </div>
    </li>`
).join('')

let cardContainer = document.getElementById('cardContainer')
let price = document.getElementById('price')

// let basket = []
let basket = JSON.parse(localStorage.getItem("basket")) || []
function addBasket(id) {
    let findProduct = products.find(item => item.id == id)
    let existingProduct = basket.find(item => item.id == id)

    if (existingProduct) {
        existingProduct.quantity += 1
    } else {
        basket.push({ ...findProduct, quantity: 1 })
    }

    localStorage.setItem("basket", JSON.stringify(basket))

    renderBasket()
    updateBasketcount()
}

// ? Mehsullarin modalda gorunmesi
function renderBasket() {
    cardContainer.innerHTML = ''
    basket.forEach((prdct, index) => {
        cardContainer.innerHTML += `
             <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4">
                <div class="col-span-2 flex items-center gap-6">
                    <div class="w-20 h-20 shrink-0">
                        <img src='${prdct.img}'
                            class="w-full h-full object-contain" />
                    </div>

                    <div>
                        <h3 class="text-[15px] font-semibold text-slate-900">
                            ${prdct.title}
                        </h3>
                    </div>
                </div>

                <div class="flex items-center justify-between gap-3">
                    <h4 class="text-[15px] font-semibold text-slate-900">
                        ${prdct.price} $
                    </h4>

                    <div class="flex items-center gap-2">
                        <button onclick="decreaseQuantity(${index})"
                            class="w-8 h-8 rounded-xl bg-gray-200 cursor-pointer">
                            ➖
                        </button>

                        <span class="font-semibold">${prdct.quantity}</span>

                        <button onclick="increaseQuantity(${index})"
                            class="w-8 h-8 rounded-xl bg-gray-200 cursor-pointer">
                            ➕
                        </button>
                    </div>
                </div>
            </div>
        `
    })
    totalPrice()
}
// ? Basketde mehsulun sayilmasi
function updateBasketcount() {
    let counts = document.querySelectorAll('.cart-count')

    let totalCount = basket.reduce((sum, item) => {
        return sum + item.quantity
    }, 0)

    counts.forEach(item => {
        item.innerHTML = totalCount
    })
}

function increaseQuantity(index) {
    basket[index].quantity++

    localStorage.setItem("basket", JSON.stringify(basket))

    renderBasket()
    updateBasketcount()
}

function decreaseQuantity(index) {
    if (basket[index].quantity > 1) {
        basket[index].quantity--
    } else {
        basket.splice(index, 1)
    }

    localStorage.setItem("basket", JSON.stringify(basket))

    renderBasket()
    updateBasketcount()

    if (basket.length === 0) {
        document.getElementById('modal').style.display = 'none'
    }
}

// ? Modalda umumi qiymet
function totalPrice() {
    let total = basket.reduce((sum, item) => {
        return sum + (Number(item.price) * item.quantity)
    }, 0)

    price.innerHTML = `
    
        <li class="flex flex-wrap gap-4 text-sm pt-3 font-bold text-slate-900 border-t border-gray-300">
            Total
            <span class="ml-auto">
                $ ${total}
            </span>
        </li>
    `
}

// ? Modalin acilib baglanmasi
function opencart() {
    let modal = document.getElementById('modal')
    modal.style.display === 'none' ? modal.style.display = 'block' : modal.style.display = 'none'
}

renderBasket()
updateBasketcount()
updateFavoriteUI()