function createCard(provider) {
    return `
        <article class="provider-card">
            <span class="provider-badge">${provider.category}</span>
            <h3><a href="profile.html?id=${provider.id}">${provider.name}</a></h3>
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

    if (providers.length === 0) {
        results.innerHTML = "<p>No providers found. Try a different category or city.</p>";
        return;
    }

    results.innerHTML = providers.map(createCard).join("");
}

function filterProviders(providers, category, city) {
    return providers.filter(function (provider) {
        const matchesCategory = !category || provider.category === category;
        const matchesCity = !city || provider.city === city;
        return matchesCategory && matchesCity;
    });
}

async function loadProviders() {
    const response = await fetch("data/providers.json");
    const providers = await response.json();

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const city = params.get("location");

    showProviders(filterProviders(providers, category, city));
}

loadProviders();