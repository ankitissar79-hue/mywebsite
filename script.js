const slides = Array.from(
    document.querySelectorAll(".collection-item")
).map(item => ({
    image: item.querySelector("img").src,
    name: item.querySelector("h3").textContent.trim()
}));

let currentSlide = 0;

function showSlide() {
    document.getElementById("slider-image").src =
        slides[currentSlide].image;

    document.getElementById("slider-image").alt =
        slides[currentSlide].name;

    document.getElementById("slider-name").textContent =
        slides[currentSlide].name;
}

function changeSlide(direction) {
    currentSlide =
        (currentSlide + direction + slides.length) % slides.length;

    showSlide();
}

// Automatically change image every 3 seconds

setInterval(function () {
    changeSlide(1);
}, 3000);
// PRODUCT ENQUIRY SYSTEM

const enquiryPopup = document.createElement("div");

enquiryPopup.id = "enquiryPopup";
enquiryPopup.className = "enquiry-overlay";

enquiryPopup.innerHTML = `
    <div class="enquiry-window"
         role="dialog"
         aria-modal="true"
         aria-label="Product enquiry">

        <button class="enquiry-close" type="button"
                aria-label="Close">×</button>

        <div id="enquiryContent"></div>

    </div>
`;

document.body.appendChild(enquiryPopup);

let selectedProduct = {};

// Detect Enquire Now buttons

document.querySelectorAll(".product-card button").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".product-card");

        selectedProduct = {
            name: card.querySelector("h3").textContent.trim(),
            image: card.querySelector("img").src,
            features: Array.from(card.querySelectorAll("li"))
                .map(item => item.textContent.trim())
        };

        showProductDetails();
    });
});


// STAGE 1: DETAILED PRODUCT INFORMATION

function showProductDetails() {

    document.getElementById("enquiryContent").innerHTML = `

        <div class="detail-label">PRODUCT DETAILS</div>

        <img class="detail-image" id="detailImage" alt="Product">

        <h2 class="detail-title" id="detailTitle"></h2>

        <h3 class="detail-price">Get Latest Price</h3>

        <p class="detail-minimum">
            Bulk orders and wholesale enquiries welcome.
        </p>

        <div class="detail-specifications">

            <h3>Product Specifications</h3>

            <ul id="detailFeatures"></ul>

        </div>

        <div class="detail-buttons">

            <button class="send-enquiry"
                    onclick="showRequirementForm()">
                Send Enquiry →
            </button>

            <button class="whatsapp-enquiry"
                    onclick="getLatestPrice()">
                WhatsApp
                <small>Get Latest Price</small>
            </button>

        </div>
    `;

    document.getElementById("detailImage").src =
        selectedProduct.image;

    document.getElementById("detailImage").alt =
        selectedProduct.name;

    document.getElementById("detailTitle").textContent =
        selectedProduct.name;

    selectedProduct.features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        document.getElementById("detailFeatures").appendChild(li);
    });

    enquiryPopup.classList.add("active");
    document.body.style.overflow = "hidden";

    enquiryPopup.querySelector(".enquiry-close").focus();
}


// STAGE 2: CUSTOMER REQUIREMENTS FORM

function showRequirementForm() {

    document.getElementById("enquiryContent").innerHTML = `

        <h2 class="requirement-heading">
            Tell us about your requirement
        </h2>

        <div class="selected-product">

            <img id="requirementImage" alt="Selected product">

            <h3 id="requirementName"></h3>

        </div>

        <form id="requirementForm">

            <div class="quantity-row">

                <div class="enquiry-field">
                    <label for="orderQuantity">Quantity</label>

                    <input type="number"
                           id="orderQuantity"
                           placeholder="Enter quantity"
                           min="1"
                           required>
                </div>

                <div class="enquiry-field">
                    <label for="orderUnit">Select Unit</label>

                    <select id="orderUnit">
                        <option>Pieces</option>
                        <option>Kilograms</option>
                        <option>Dozens</option>
                        <option>Sets</option>
                        <option>Boxes</option>
                    </select>
                </div>

            </div>

            <div class="quantity-options">

                <button type="button" onclick="setQuantity(250)">250</button>

                <button type="button" onclick="setQuantity(350)">350</button>

                <button type="button" onclick="setQuantity(500)">500</button>

                <button type="button" onclick="setQuantity(700)">700</button>

                <button type="button" onclick="setQuantity(950)">950</button>

                <button type="button" onclick="setQuantity(1250)">1250</button>

            </div>

            <textarea id="additionalDetails"
                      placeholder="Additional details"
                      aria-label="Additional details"
                      rows="4"></textarea>

            <div class="mobile-row">

                <select id="countryCode" aria-label="Country code">
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+61">🇦🇺 +61</option>
                </select>

                <input type="tel"
                       id="customerMobile"
                       placeholder="Mobile number"
                       aria-label="Mobile number"
                       inputmode="numeric"
                       pattern="[0-9]{7,15}"
                       required>

            </div>

            <button type="submit" class="submit-enquiry">
                Submit Now →
            </button>

            <p class="enquiry-note">
                Your enquiry will be sent through WhatsApp.
            </p>

        </form>
    `;

    document.getElementById("requirementImage").src =
        selectedProduct.image;

    document.getElementById("requirementName").textContent =
        selectedProduct.name;

    document.getElementById("requirementForm")
        .addEventListener("submit", submitEnquiry);

    document.getElementById("orderQuantity").focus();
}


// QUANTITY SHORTCUTS

function setQuantity(quantity) {

    document.getElementById("orderQuantity").value = quantity;

    document.querySelectorAll(".quantity-options button")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                Number(button.textContent) === quantity
            );

        });
}


// GET LATEST PRICE THROUGH WHATSAPP

function getLatestPrice() {

    const message =
        `Hello anupriye metal industry,

I am interested in ${selectedProduct.name}.

Kindly share your latest price and product details.`;

    window.open(
        "https://wa.me/918968439049?text=" +
        encodeURIComponent(message),
        "_blank",
        "noopener,noreferrer"
    );
}


// SUBMIT CUSTOMER ENQUIRY

function submitEnquiry(event) {

    event.preventDefault();

    const quantity =
        document.getElementById("orderQuantity").value;

    const unit =
        document.getElementById("orderUnit").value;

    const details =
        document.getElementById("additionalDetails").value;

    const countryCode =
        document.getElementById("countryCode").value;

    const mobile =
        document.getElementById("customerMobile").value.trim();

    if (countryCode === "+91" && !/^[6-9][0-9]{9}$/.test(mobile)) {
        alert("Please enter a valid 10-digit Indian mobile number.");
        return;
    }

    const message =
        `NEW PRODUCT ENQUIRY

anupriye metal industry

Product: ${selectedProduct.name}
Required Quantity: ${quantity} ${unit}
Customer Mobile: ${countryCode} ${mobile}
Additional Details: ${details || "None"}

Kindly provide your best quotation.`;

    window.open(
        "https://wa.me/918968439049?text=" +
        encodeURIComponent(message),
        "_blank",
        "noopener,noreferrer"
    );
}


// CLOSE POPUP

function closeEnquiryPopup() {

    enquiryPopup.classList.remove("active");

    document.body.style.overflow = "";
}

enquiryPopup.querySelector(".enquiry-close")
    .addEventListener("click", closeEnquiryPopup);


// Close by clicking outside

enquiryPopup.addEventListener("click", function (event) {

    if (event.target === enquiryPopup) {
        closeEnquiryPopup();
    }
});


// Close using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeEnquiryPopup();
    }
});
// OUR COLLECTION PRODUCT DESCRIPTIONS

const collectionDescriptions = {

    "Dinner Set": [
        "Minimum Order Quantity: 20 Pieces",
        "Base Type: Single-Ply",
        "Capacity: 3 Ltr",
        "Color: Silver",
        "Corrosion Resistant: Rust-Proof",
        "Diameter (inch): 8.75",
        "Features: Mirror Polish Finish",
        "Handle Type: No",
        "Heat Resistance: Yes",
        "Main Material: Stainless Steel",
        "Material Grade: 22",
        "Product Type: Utensil Sets",
        "Size: 12",
        "Surface Finish: Yes",
        "Thickness: 1 Micrometer",
        "Usage: Kitchen"
    ],

    "Stainless Steel Heavy Lotta": [
        "Minimum Order Quantity: 200 Pieces",
        "Main Material: Stainless Steel",
        "Other Material: Metal",
        "Size: Customized",
        "Surface Finish: Polished",
        "Usage: Commercial / Household"
    ],

    "Stainless Steel Laser Parat": [
        "Minimum Order Quantity: 200 Kilograms",
        "Main Material: Stainless Steel",
        "Other Material: Metal",
        "Size: Customized",
        "Surface Finish: Polished",
        "Usage: Commercial / Household"
    ],

    "Stainless Steel Milk Conatiner": [
        "Minimum Order Quantity: 10 Pieces",
        "Color: Silver",
        "Size: 40 L",
        "Surface Finish: Polish",
        "Thickness: Different Sizes Available",
        "Usage: Household / Commercial"
    ],

    "Stainless Steel Baby Milk Bottle": [
        "Main Material: Stainless Steel",
        "Material Grade: 304",
        "Small Bottle Weight: 220 Gms",
        "Large Bottle Weight: 290 Gms"
    ],

    "Aluminium Top": [
        "Main Material: Aluminium"
    ],

    "Stainless Steel Tope With Lid": [
        "Minimum Order Quantity: 200 Pieces",
        "Main Material: Stainless Steel",
        "Other Material: Metal",
        "Size: Customized",
        "Surface Finish: Polished",
        "Usage: Commercial / Household"
    ]

};

// MAKE COLLECTION PRODUCTS CLICKABLE

document.querySelectorAll(".collection-item").forEach(item => {

    item.addEventListener("click", function () {

        const productName =
            this.querySelector("h3").textContent.trim();

        selectedProduct = {
            name: productName,

            image: this.querySelector("img").src,

            features: collectionDescriptions[productName] || [
                "Contact us for product specifications."
            ]
        };

        showProductDetails();

    });

    // Enable keyboard access

    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");

    item.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            this.click();
        }
    });

});

/* ==============================
   NAVIGATION MENU
============================== */

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");

const sideNavigation =
    document.getElementById("sideNavigation");

const navigationOverlay =
    document.getElementById("navigationOverlay");

const allProductsPage =
    document.getElementById("allProductsPage");

const allProductsGrid =
    document.getElementById("allProductsGrid");


function openNavigation() {

    sideNavigation.inert = false;

    sideNavigation.classList.add("active");

    navigationOverlay.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

    menuClose.focus();
}


function closeNavigation() {

    menuToggle.focus();

    sideNavigation.classList.remove("active");

    navigationOverlay.classList.remove("active");

    sideNavigation.inert = true;

    menuToggle.setAttribute("aria-expanded", "false");
}


menuToggle.addEventListener("click", openNavigation);

menuClose.addEventListener("click", closeNavigation);

navigationOverlay.addEventListener(
    "click", closeNavigation
);


document.querySelectorAll(".side-navigation a")
    .forEach(function(link) {

        link.addEventListener("click", function() {

            closeNavigation();

        });

    });


/* ==============================
   ALL PRODUCTS CATALOGUE
============================== */

function displayAllProducts() {

    allProductsGrid.innerHTML = "";

    const existingProducts = document.querySelectorAll(
        ".product-card, .collection-item"
    );

    const addedProducts = new Set();

    existingProducts.forEach(function(product) {

        const nameElement = product.querySelector("h3");

        const imageElement = product.querySelector("img");

        if (!nameElement || !imageElement) return;


        const name = nameElement.textContent.trim();

        const image = imageElement.src;

        const productKey = name.toLowerCase();


        // Prevent duplicate products

        if (addedProducts.has(productKey)) return;

        addedProducts.add(productKey);


        let features = [];


        // Get Most Selling Products descriptions

        if (product.classList.contains("product-card")) {

            features = Array.from(
                product.querySelectorAll("li")
            ).map(function(item) {

                return item.textContent.trim();

            });

        }


        // Get Our Collection descriptions

        else {

            features = collectionDescriptions[name] || [];

        }


        if (features.length === 0) {

            features = [
                "Contact us for product specifications."
            ];

        }


        // Create product card

        const card = document.createElement("div");

        card.className = "catalogue-card";

        card.innerHTML = `
            <img>
            <h3></h3>
            <button type="button">Enquire Now</button>
        `;


        card.querySelector("img").src = image;

        card.querySelector("img").alt = name;

        card.querySelector("h3").textContent = name;


        // Open existing product details popup

        card.addEventListener("click", function() {

            selectedProduct = {

                name: name,

                image: image,

                features: features

            };

            showProductDetails();

        });


        allProductsGrid.appendChild(card);

    });


    // Display total number of products

    document.getElementById("productCount")
        .textContent = addedProducts.size + " PRODUCTS";


    allProductsPage.classList.add("active");

    allProductsPage.scrollTop = 0;

}


/* Open All Products */

document.getElementById("allProductsLink")
    .addEventListener("click", function(event) {

        event.preventDefault();

        closeNavigation();

        displayAllProducts();

        document.getElementById("closeAllProducts").focus();

    });


/* Back to Home */

function closeCatalogue() {

    allProductsPage.classList.remove("active");

    menuToggle.focus();

}


document.getElementById("closeAllProducts")
    .addEventListener("click", closeCatalogue);


/* Close navigation or catalogue using Escape */

document.addEventListener("keydown", function(event) {

    if (event.key !== "Escape") return;

    const popup = document.getElementById("enquiryPopup");

    if (popup && popup.classList.contains("active")) {

        return;

    }

    if (sideNavigation.classList.contains("active")) {

        closeNavigation();

    }

    else if (allProductsPage.classList.contains("active")) {

        closeCatalogue();

    }

});
// PRODUCT SEARCH FUNCTIONALITY

const productSearchInput =
    document.getElementById("productSearch");

function filterCatalogueProducts() {

    const searchText =
        productSearchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(
        "#allProductsGrid .catalogue-card"
    );

    let visibleProducts = 0;

    cards.forEach(function(card) {

        const productName = card.querySelector("h3")
            .textContent.toLowerCase();

        const matches = productName.includes(searchText);

        card.hidden = !matches;

        if (matches) {
            visibleProducts++;
        }

    });

    document.getElementById("productCount")
        .textContent = visibleProducts + " PRODUCTS";

    document.getElementById("noProductsFound")
        .hidden = visibleProducts !== 0;

}

productSearchInput.addEventListener(
    "input", filterCatalogueProducts
);

document.getElementById("allProductsLink")
    .addEventListener("click", function() {

        productSearchInput.value = "";

        filterCatalogueProducts();

    });
// HOMEPAGE PRODUCT SEARCH

document.getElementById("homeSearchForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const searchValue = document
            .getElementById("homeProductSearch")
            .value.trim();

        if (searchValue === "") return;

        displayAllProducts();

        document.getElementById("productSearch")
            .value = searchValue;

        filterCatalogueProducts();

    });
    Object.assign(collectionDescriptions, {

    "Milk Can": [
        "Main Material: Stainless Steel",
        "Material Grade: 304",
        "Capacity: 5 Litres to 50 Litres",
        "Product Type: Milk Can"
    ],

    "Stainless Steel Mathaar Glass": [
        "Main Material: Stainless Steel",
        "Weight: 120 Grams",
        "Capacity: 300 ml",
        "Design: Mathaar (Hammered)",
        "Quality: Premium"
    ],

    "Stainless Steel Water Jug": [
        "Main Material: Stainless Steel",
        "Weight: 400 Grams",
        "Surface Finish: Premium Polish",
        "Design: Laser Print"
    ],

    "Stainless Steel Mug": [
        "Main Material: Stainless Steel",
        "Product Type: Army Mug",
        "Construction: Double Wall",
        "Weight: 360 Grams",
        "Capacity: 600 ml"
    ],

    "Copper Curved Bottle": [
        "Material: Stainless Steel / Copper",
        "Capacity: 1 Litre",
        "Design: Curve Design",
        "Color: Jordan Color"
    ],

    "Stainless Steel Storage Container": [
        "Main Material: Stainless Steel",
        "Available Sizes: 7, 8 and 9 Inches",
        "Weight: 600 Grams",
        "Product Type: Storage Dibba"
    ],

    "Stainless Steel See Through Masala Dibba": [
        "Main Material: Stainless Steel",
        "Available Size Numbers: 11, 12 and 13",
        "Set Weight: 2 Kg",
        "Lid Type: See Through",
        "Surface Finish: Premium Polish"
    ],

    "Stainless Steel Balti With Lid": [
        "Main Material: Stainless Steel",
        "Available Size Numbers: 0 to 4",
        "Available Capacities: 3, 5, 7/8, 9/10 and 13/14 Litres",
        "Design: Deep Line Design",
        "Handle: Yes",
        "Lid: Included",
        "Size 0 Weight With Lid: 622 Grams",
        "Size 1 Weight With Lid: 820 Grams",
        "Size 2 Weight With Lid: 1015 Grams",
        "Size 3 Weight With Lid: 1164 Grams"
    ],
    "Stainless Steel Thali": [
    "Main Material: Stainless Steel",
    "Product Type: Partition Plate",
    "Design: 5-in-1 Partition",
    "Compartment Shape: Square Bowl",
    "Weight: 450 Grams",
    "Surface Finish: Mirror Polish"
],
   "Stainless Steel Designer Jug": [
    "Main Material: Stainless Steel",
    "Product Type: Water Jug",
    "Weight: 400 Grams",
    "Surface Finish: Premium Polish",
    "Design: Laser Print"
],

});
// Additional Products for Left Slider

slides.push(

    {
        image: "baltiled.jpeg",
        name: "Stainless Steel Balti With Lid"
    },

    {
        image: "cup.jpeg",
        name: "Stainless Steel Mathaar Glass"
    },

    {
        image: "dibba.jpeg",
        name: "Stainless Steel Storage Container"
    },

    {
        image: "jug.jpeg",
        name: "Stainless Steel Water Jug"
    },

    {
        image: "jug2.jpeg",
        name: "Stainless Steel Designer Jug"
    },

    {
        image: "lid.jpeg",
        name: "Stainless Steel See Through Masala Dibba"
    },

    {
        image: "Milkcan.jpeg",
        name: "304 Grade Stainless Steel Milk Can"
    },

    {
        image: "mug.jpeg",
        name: "Stainless Steel Army Mug"
    },

    {
        image: "plate.jpeg",
        name: "Stainless Steel Plate"
    },

    {
        image: "thaal.jpeg",
        name: "Stainless Steel Thali"
    }

);
/* Explore All Products Button */

// Explore All Products Button

document.getElementById("exploreAllProducts")
    .addEventListener("click", function () {

        productSearchInput.value = "";

        displayAllProducts();

        filterCatalogueProducts();

        document.getElementById("closeAllProducts").focus();

    });
// Send Enquiry buttons for Our Collection

document.querySelectorAll(".collection-item").forEach(item => {
    const name = item.querySelector("h3");
    if (!name) return;

    const info = document.createElement("div");
    info.className = "collection-enquiry-info";

    name.before(info);
    info.appendChild(name);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "collection-enquiry-btn";
    button.textContent = "Send Enquiry →";

    button.addEventListener("keydown", event => {
        event.stopPropagation();
    });

    button.addEventListener("click", event => {
        event.stopPropagation();

        const message = `Hello, I am interested in ${name.textContent.trim()}. Please share the price and wholesale details.`;

        window.open(
            "https://wa.me/918968439049?text=" +
            encodeURIComponent(message),
            "_blank",
            "noopener,noreferrer"
        );
    });

    info.appendChild(button);
});
