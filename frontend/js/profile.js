function createProfile(provider) {
    return `
        <span class="provider-badge">${provider.category}</span>
        <h1>${provider.name}</h1>
        <p class="profile-specialty">${provider.specialty}</p>
        <ul class="profile-details">
            <li>Location: <span class="provider-location">${provider.area}, ${provider.city}</span></li>
            <li>Experience: ${provider.experience} years</li>
            <li>Fee: ₹${provider.fee}</li>
            <li>Languages: ${provider.languages.join(", ")}</li>
        </ul>
        <p><a href="listings.html">&larr; Back to results</a></p>
    `;
}

async function loadProfile() {
    const container = document.getElementById("profile");
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const response = await fetch("data/providers.json");
    const providers = await response.json();

    const provider = providers.find(function (item) {
        return item.id === id;
    });

    if (!provider) {
        container.innerHTML = '<h1>Provider not found</h1><p><a href="listings.html">Back to results</a></p>';
        return;
    }

    document.title = provider.name + " | SamTerium";
    container.innerHTML = createProfile(provider);
}

loadProfile();