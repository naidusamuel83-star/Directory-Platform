async function loadProviders(params) {
    const response = await fetch("data/providers.json");
    const providers = await response.json();
    return log(providers);
}

loadProviders();