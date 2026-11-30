
/* Image Collection */

const images = [

    {
        title: "Mountain Beauty",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },

    {
        title: "Green Forest",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },

    {
        title: "Ocean Waves",
        category: "nature",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"
    },

    {
        title: "Modern Building",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },

    {
        title: "City Architecture",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },

    {
        title: "Urban Design",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900"
    },

    {
        title: "Beautiful Deer",
        category: "animals",
        url: "https://images.unsplash.com/photo-1484406566174-9da000fda645?w=900"
    },

    {
        title: "Wild Fox",
        category: "animals",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
    },

    {
        title: "Colorful Bird",
        category: "animals",
        url: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900"
    }

];


/* HTML Elements */

const gallery = document.getElementById("gallery");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const imageTitle = document.getElementById("imageTitle");

const imageCategory = document.getElementById("imageCategory");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const filterButtons = document.querySelectorAll(".filter-btn");


/* Current Image Details */

let currentImages = images;

let currentIndex = 0;


/* Display Images */

function displayImages(imageList) {

    gallery.innerHTML = "";

    imageList.forEach((image, index) => {

        const card = document.createElement("div");

        card.className = "gallery-item";

        card.innerHTML = `
            <img src="${image.url}"
                 alt="${image.title}"
                 loading="lazy">

            <div class="image-info">
                <h3>${image.title}</h3>
                <p>${image.category}</p>
            </div>
        `;

        card.addEventListener("click", () => {

            currentImages = imageList;

            openLightbox(index);

        });

        gallery.appendChild(card);

    });

}


/* Open Lightbox */

function openLightbox(index) {

    currentIndex = index;

    const image = currentImages[currentIndex];

    lightboxImage.src = image.url;

    lightboxImage.alt = image.title;

    imageTitle.textContent = image.title;

    imageCategory.textContent = image.category;

    lightbox.classList.add("active");

}


/* Close Lightbox */

function closeLightbox() {

    lightbox.classList.remove("active");

}


/* Next Image */

function nextImage() {

    currentIndex++;

    if (currentIndex >= currentImages.length) {

        currentIndex = 0;

    }

    openLightbox(currentIndex);

}


/* Previous Image */

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = currentImages.length - 1;

    }

    openLightbox(currentIndex);

}


/* Category Filters */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "all") {

            currentImages = images;

        } else {

            currentImages = images.filter(image =>

                image.category === category

            );

        }

        displayImages(currentImages);

    });

});


/* Button Events */

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


/* Close on Outside Click */

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* Keyboard Navigation */

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) {

        return;

    }

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

});


/* Display All Images Initially */

displayImages(images);
