/* =========================================================
   DELZID PRODUCT GALLERY
   =========================================================
   
   TO ADD / CHANGE PRODUCTS:
   Only edit the "products" section below.

   IMAGE EXAMPLE:
   gallery/bathroom/bathroom-shelf.jpg

   Your folder should look like:

   Delzid-V2/
   ├── index.html
   ├── style.css
   ├── script.js
   └── gallery/
       ├── bathroom/
       ├── bedding/
       ├── curtains/
       ├── kitchen/
       ├── appliances/
       ├── towels/
       └── home/

========================================================= */


/* =========================================================
   1. PRODUCTS
   ========================================================= */

const products = [

    {
        name: "Blenders",
        category: "Kitchen",
        price: 120,
        image: "Gallery/Kitchen/Blenders.avif",
        tag: "NEW"
    },

    {
        name: "Microwaves",
        category: "Kitchen",
        price: 150,
        image: "Gallery/Kitchen/microwave.avif",
        tag: "POPULAR"
    },

    

    {
        name: "Non-Stick Cookware Set",
        category: "Kitchen",
        price: 650,
        image: "Gallery/kitchen/cookware.avif",
        tag: "BESTSELLER"
    },

        
    {
        name: "Queen 4-Piece Bedsheet Set",
        category: "Bedding",
        price: 190,
        image: "gallery/bedding/bedding.jpg",
        tag: "HOT"
    },

    {
        name: "Luxury Duvet Set",
        category: "Bedding",
        price: 350,
        image: "gallery/bedding/OIP.webp",
        tag: "PREMIUM"
    },


    {
        name: "Large Bath Towel Set",
        category: "Towels",
        price: 260,
        image: "gallery/towels/towel.jpg",

        tag: "VALUE"
    },


    {
        name: "Cookware",
        category: "Kitchen",
        price: 95,
        image: "gallery/Kitchen/Cookware Set.webp",
        tag: "NEW"
    }

];



/* =========================================================
   2. WEBSITE SETTINGS
========================================================= */

const WHATSAPP_NUMBER = "233548175969";



/* =========================================================
   3. PRODUCT DISPLAY
========================================================= */

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("filter");

let currentCategory = "All";


/* =========================================================
   4. GHANA CEDI FORMAT
========================================================= */

function formatPrice(price) {

    return `GH₵ ${price.toLocaleString("en-GH")}`;

}



/* =========================================================
   5. DISPLAY PRODUCTS
========================================================= */

function displayProducts() {

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filteredProducts = products.filter(product => {

        const categoryMatch =
            currentCategory === "All" ||
            product.category === currentCategory;

        const searchMatch =
            `${product.name} ${product.category}`
                .toLowerCase()
                .includes(searchText);

        return categoryMatch && searchMatch;

    });


    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `
            <div style="
                grid-column:1/-1;
                padding:60px;
                text-align:center;
                background:#fff;
            ">
                <h3>No products found</h3>
                <p>Try another product name or category.</p>
            </div>
        `;

        return;

    }


    productGrid.innerHTML = filteredProducts.map(product => {

        return `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.src='delzid-profile.png'"
                >

                <span class="tag">
                    ${product.tag}
                </span>

                <button
                    class="heart"
                    aria-label="Save ${product.name}"
                    onclick="toggleFavourite(this)"
                >
                    ♡
                </button>

            </div>


            <div class="product-info">

                <small>
                    ${product.category}
                </small>

                <h3>
                    ${product.name}
                </h3>


                <div class="price-row">

                    <span class="price">
                        ${formatPrice(product.price)}
                    </span>


                    <button
                        class="order-mini"
                        onclick="orderProduct('${escapeText(product.name)}')"
                    >
                        Order
                    </button>

                </div>

            </div>

        </article>

        `;

    }).join("");

}



/* =========================================================
   6. WHATSAPP ORDER
========================================================= */

function orderProduct(productName) {

    const message =
        `Hello Delzid, I am interested in: ${productName}. ` +
        `Please confirm availability, price and delivery.`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}



/* =========================================================
   7. FAVOURITE BUTTON
========================================================= */

function toggleFavourite(button) {

    if (button.textContent.trim() === "♡") {

        button.textContent = "♥";

    } else {

        button.textContent = "♡";

    }

}



/* =========================================================
   8. SAFELY HANDLE PRODUCT NAMES
========================================================= */

function escapeText(text) {

    return text
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'");

}



/* =========================================================
   9. CATEGORY BUTTONS
========================================================= */

document
    .querySelectorAll(".category-chip")
    .forEach(button => {

        button.addEventListener("click", function () {

            currentCategory = this.dataset.filter;

            if (categoryFilter) {
                categoryFilter.value = currentCategory;
            }


            document
                .querySelectorAll(".category-chip")
                .forEach(btn => {

                    btn.classList.remove("active");

                });


            this.classList.add("active");

            displayProducts();

        });

    });



/* =========================================================
   10. CATEGORY DROPDOWN
========================================================= */

if (categoryFilter) {

    categoryFilter.addEventListener("change", function () {

        currentCategory = this.value;


        document
            .querySelectorAll(".category-chip")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.filter === currentCategory
                );

            });


        displayProducts();

    });

}



/* =========================================================
   11. PRODUCT SEARCH
========================================================= */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        displayProducts
    );

}



/* =========================================================
   12. MOBILE MENU
========================================================= */

const menuButton =
    document.getElementById("menuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");


if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", function () {

        mobileMenu.classList.toggle("show");

    });


    mobileMenu
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener("click", function () {

                mobileMenu.classList.remove("show");

            });

        });

}



/* =========================================================
   13. GALLERY IMAGE VIEWER
========================================================= */

const imageModal =
    document.getElementById("imageModal");

const modalImage =
    document.getElementById("modalImage");

const modalClose =
    document.getElementById("modalClose");


document
    .querySelectorAll(".gallery-item")
    .forEach(item => {

        item.addEventListener("click", function () {

            modalImage.src =
                this.dataset.image;

            imageModal.classList.add("show");

            imageModal.setAttribute(
                "aria-hidden",
                "false"
            );

        });

    });


if (modalClose) {

    modalClose.addEventListener("click", function () {

        imageModal.classList.remove("show");

        imageModal.setAttribute(
            "aria-hidden",
            "true"
        );

    });

}


if (imageModal) {

    imageModal.addEventListener("click", function (event) {

        if (event.target === imageModal) {

            imageModal.classList.remove("show");

            imageModal.setAttribute(
                "aria-hidden",
                "true"
            );

        }

    });

}



/* =========================================================
   14. BACK TO TOP
========================================================= */

const backTop =
    document.getElementById("backTop");


window.addEventListener("scroll", function () {

    if (!backTop) return;

    if (window.scrollY > 600) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


if (backTop) {

    backTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}



/* =========================================================
   15. START WEBSITE
========================================================= */

displayProducts();