
/* =================================
   PERSONAL DIGITAL ID
   BLACK MINIMALIST EDITION
   ================================= */

// PROFILE INFORMATION

const profile = {
    name: "YOUR NAME",
    description: "Welcome to my digital space."
};


// SOCIAL MEDIA AND GAMING ACCOUNTS

const accounts = [

    // SOCIAL MEDIA

    {
        name: "Facebook",
        category: "social",
        url: "https://www.facebook.com/share/19yjaLxqs5/"
    },

    {
        name: "Instagram",
        category: "social",
        url: "https://www.instagram.com/jm_enerva?jplx=a3Y1OXZlZTEzNmc="
    },

    {
        name: "TikTok",
        category: "social",
        url: "https://www.tiktok.com/@jimgym8?_r=1&_t=ZS-9CDd5WdW3SG"
    }

    // ADD FUTURE ACCOUNTS BELOW
];


// CONTACT INFORMATION

const contact = {
    email: "",
    phone: ""
};


// DISPLAY PROFILE

const nameElement = document.querySelector(".profile h1");
const descriptionElement =
    document.querySelector(".description");

if (nameElement) {
    nameElement.textContent = profile.name;
}

if (descriptionElement) {
    descriptionElement.textContent = profile.description;
}


// DISPLAY ACCOUNT BUTTONS

function addAccount(account) {

    const container = document.getElementById(
        account.category + "-links"
    );

    if (!container || !account.url) return;

    if (!/^https:\/\//i.test(account.url)) return;

    const button = document.createElement("a");

    button.className = "link";
    button.href = account.url;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    button.textContent = account.name + " ↗";

    container.appendChild(button);
}


// LOAD ALL ACCOUNTS

accounts.forEach(addAccount);


// DISPLAY CONTACT INFORMATION

const contactContainer =
    document.getElementById("contact-links");

if (contact.email) {

    const emailButton = document.createElement("a");

    emailButton.className = "link";
    emailButton.href = "mailto:" + contact.email;
    emailButton.textContent = "Email Me ↗";

    contactContainer.appendChild(emailButton);
}

if (contact.phone) {

    const phoneButton = document.createElement("a");

    phoneButton.className = "link";
    phoneButton.href = "tel:" + contact.phone;
    phoneButton.textContent = "Call Me ↗";

    contactContainer.appendChild(phoneButton);
}


// READY

console.log("Personal Digital ID successfully loaded!");
