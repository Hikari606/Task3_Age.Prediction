const form = document.getElementById('ageForm');
const resultsContainer = document.getElementById('resultsContainer');
form.onsubmit = async (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    if (!name) return;
    const card = document.createElement('div');
    card.className = 'resultCard';
    card.textContent = 'Predicting...';
    resultsContainer.prepend(card);
    try {
        const res = await fetch(`https://api.agify.io/?name=${name}`);
        const data = await res.json();

        if (data.age !== null) {
            card.innerHTML = `<p><strong>Name:</strong> ${data.name}</p>
                              <p><strong>Predicted Age:</strong> ${data.age} years</p>`;
        } else {
            card.innerHTML = `<p>Error: Cannot predict age for "${name}".</p>`;
        }
    } catch {
        card.innerHTML = `<p>Error: Something went wrong while predicting.</p>`;
    }
    document.getElementById('nameInput').value = '';
};
