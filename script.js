
// DAMUCKA INTERIORS WEBSITE

console.log("Welcome to Damucka Interiors!");

console.log("Website designed by David Karuri");

// Welcome message
document.addEventListener("DOMContentLoaded", function() {

    console.log("Website loaded successfully!");

});

// GALLERY FUNCTIONALITY

const galleryItems = document.querySelectorAll(
    ".gallery-item"
);

galleryItems.forEach(function(item) {

    item.addEventListener("click", function() {

        const projectName = item.querySelector(
            "h3"
        ).textContent;

        console.log(
            "Selected project: " + projectName
        );

    });

});

// CONTACT FORM FUNCTIONALITY

const enquiryForm = document.getElementById(
    "enquiryForm"
);

if (enquiryForm) {

    enquiryForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name = document.getElementById(
                "name"
            ).value;

            const email = document.getElementById(
                "email"
            ).value;

            const phone = document.getElementById(
                "phone"
            ).value;

            const message = document.getElementById(
                "message"
            ).value;

            const businessNumber = "254700000000";

            const whatsappMessage =
                "Hello Damucka Interiors!" +
                "\nName: " + name +
                "\nEmail: " + email +
                "\nPhone: " + phone +
                "\nEnquiry: " + message;

            const whatsappURL =
                "https://wa.me/" +
                businessNumber +
                "?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        }
    );

}
