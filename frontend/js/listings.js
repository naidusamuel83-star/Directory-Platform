async function loadProviders(params) {
    const response = await fetch("data/providers.json");
    const providers = await response.json();
    return log(providers);
}

function createCard(provider) {
    return `
        <article class="provider-card">
            <span class="provider-badge">${provider.category}</span>
            <h3>${provider.name}</h3>
            <p>${provider.specialty}</p>
            <p class="provider-location">${provider.area}, ${provider.city}</p>
            <p>${provider.experience} years of experience</p>
            <p>Fee: ₹${provider.fee}</p>
            <p>Languages: ${provider.languages.join(", ")}</p>
        </article>
        `;
}

function showProviders(providers) {
    const results = document.getElementById("results");
    results.innerHTML = providers.map(createCard).join("");
}

async function loadProviders() {
     const response = await fetch("data/providers.json");
    const providers = await response.json();
    showProviders(providers);
}

loadProviders();