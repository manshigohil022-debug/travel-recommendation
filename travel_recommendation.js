const beaches = [
{
name: "Maldives",
imageUrl: "beach1.jpg",
description: "Crystal-clear waters and white sandy beaches."
},
{
name: "Bora Bora",
imageUrl: "beach2.jpg",
description: "A beautiful island paradise in French Polynesia."
}
];

const temples = [
{
name: "Golden Temple",
imageUrl: "golden-temple.jpg",
description: "One of the most sacred places in Sikhism."
},
{
name: "Ram Mandir",
imageUrl: "ram-mandir.jpg",
description: "Historic temple famous for its stunning architecture."
}
];

const countries = [
{
name: "Canada",
imageUrl: "city1.jpg",
description: "Famous for Niagara Falls, beautiful landscapes, and vibrant cities."
},
{
name: "Australia",
imageUrl: "city2.jpg",
description: "Known for the Sydney Opera House, beaches, and unique wildlife."
}
];

function search() {


const keyword = document
    .getElementById("search-input")
    .value
    .toLowerCase();

const results = document.getElementById("results");

let output = "";

// Show all beaches
if (keyword === "beach" || keyword === "beaches") {

    beaches.forEach(function(beach) {
        output += `
        <div class="card">
            <img src="${beach.imageUrl}" alt="${beach.name}">
            <h2>${beach.name}</h2>
            <p>${beach.description}</p>
        </div>
        `;
    });

    results.innerHTML = output;
    return;
}


if (keyword === "temple" || keyword === "temples") {

    temples.forEach(function(temple) {
        output += `
        <div class="card">
            <img src="${temple.imageUrl}" alt="${temple.name}">
            <h2>${temple.name}</h2>
            <p>${temple.description}</p>
        </div>
        `;
    });

    results.innerHTML = output;
    return;
}

if (keyword === "country" || keyword === "countries") {

    countries.forEach(function(country) {
        output += `
        <div class="card">
            <img src="${country.imageUrl}" alt="${country.name}">
            <h2>${country.name}</h2>
            <p>${country.description}</p>
        </div>
        `;
    });

    results.innerHTML = output;
    return;
}

beaches.forEach(function(beach) {
    if (beach.name.toLowerCase().includes(keyword)) {
        output += `
        <div class="card">
            <img src="${beach.imageUrl}" alt="${beach.name}">
            <h2>${beach.name}</h2>
            <p>${beach.description}</p>
        </div>
        `;
    }
});

temples.forEach(function(temple) {
    if (temple.name.toLowerCase().includes(keyword)) {
        output += `
        <div class="card">
            <img src="${temple.imageUrl}" alt="${temple.name}">
            <h2>${temple.name}</h2>
            <p>${temple.description}</p>
        </div>
        `;
    }
});

countries.forEach(function(country) {
    if (country.name.toLowerCase().includes(keyword)) {
        output += `
        <div class="card">
            <img src="${country.imageUrl}" alt="${country.name}">
            <h2>${country.name}</h2>
            <p>${country.description}</p>
        </div>
        `;
    }
});

if (output === "") {
    results.innerHTML = "<p>No recommendations found.</p>";
} else {
    results.innerHTML = output;
}


}


const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", search);

const resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click", function () {
document.getElementById("search-input").value = "";
document.getElementById("results").innerHTML = "";
});

const clearBtn = document.getElementById("clear-btn");

clearBtn.addEventListener("click", function () {
document.getElementById("search-input").value = "";
});
