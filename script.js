function predictPrice() {
    const area = Number(document.getElementById('area').value);
    const bedrooms = Number(document.getElementById('bedrooms').value);
    const bathrooms = Number(document.getElementById('bathrooms').value);
    const location = document.getElementById('location').value;

    if (area && bedrooms && bathrooms && location) {
        let locationFactor = 1;
        if (location === "city") locationFactor = 1.5;
        else if (location === "suburb") locationFactor = 1.2;
        else if (location === "village") locationFactor = 0.8;

        const estimatedPrice = ((area * 50 + bedrooms * 30000 + bathrooms * 20000) * locationFactor)
            .toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

        document.getElementById('result').innerHTML = `
            🏡 Estimated Price: <span style="color: #00FFFF; font-weight:bold">${estimatedPrice}</span>
        `;
    } else {
        document.getElementById('result').innerHTML = `
            ⚠️ Please fill out all fields to get a prediction!
        `;
    }
}