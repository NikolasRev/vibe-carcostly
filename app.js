import { prorate } from './mathEngine.js';

const state = JSON.parse(localStorage.getItem('carData')) || {
    region: 'EU',
    fuel: 0,
    insurance: 0,
    tax: 0,
    maintItems: [] // Array for {id, name, cost, years}
};

const labels = {
    EU: { tax: "Road Tax (CO2)", inspection: "MOT / TÜV / CT", currency: "€" },
    USA: { tax: "State Registration", inspection: "Smog / Emissions", currency: "$" },
    CA: { tax: "Provincial Plates", inspection: "Safety Inspection", currency: "CA$" }
};

// Update Labels when Country changes
document.getElementById('region-select').addEventListener('change', (e) => {
    state.region = e.target.value;
    const config = labels[state.region];
    document.getElementById('tax-label').innerText = config.tax;
    document.querySelectorAll('.currency-unit').forEach(el => el.innerText = config.currency);
    updateUI();
});

// Function to add a Maintenance Row (The 2-3 year items)
document.getElementById('add-maint-btn').addEventListener('click', () => {
    const id = Date.now();
    state.maintItems.push({ id, name: "New Item", cost: 0, years: 2 });
    renderMaintenanceList();
});

function renderMaintenanceList() {
    const list = document.getElementById('maintenance-list');
    list.innerHTML = '';
    
    state.maintItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'maint-row';
        div.innerHTML = `
            <input type="text" value="${item.name}" onchange="updateItem(${item.id}, 'name', this.value)">
            <input type="number" placeholder="Cost" onchange="updateItem(${item.id}, 'cost', this.value)">
            <select onchange="updateItem(${item.id}, 'years', this.value)">
                <option value="1">Every Year</option>
                <option value="2" selected>Every 2 Yrs</option>
                <option value="3">Every 3 Yrs</option>
                <option value="5">Every 5 Yrs</option>
            </select>
            <button onclick="removeItem(${item.id})" class="delete-btn">×</button>
        `;
        list.appendChild(div);
    });
}

// Global helpers for the dynamic rows
window.updateItem = (id, key, value) => {
    const item = state.maintItems.find(i => i.id === id);
    item[key] = key === 'name' ? value : parseFloat(value);
    updateUI();
};

window.removeItem = (id) => {
    state.maintItems = state.maintItems.filter(i => i.id !== id);
    renderMaintenanceList();
    updateUI();
};

// ... include the Chart.js and updateUI logic from the previous step ...