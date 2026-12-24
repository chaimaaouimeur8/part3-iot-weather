
async function loadCurrent() {
    const response = await fetch("/api/readings/current");
    const data = await response.json();

    if (data) {
        document.getElementById("temperature").textContent = data.temperature;
        document.getElementById("humidity").textContent = data.humidity;
        document.getElementById("timestamp").textContent =
            new Date(data.timestamp).toLocaleString();
    }
}

async function loadLast24() {
    const response = await fetch("/api/readings/last24");
    const readings = await response.json();

    const table = document.getElementById("readingsTable");
    table.innerHTML = "";

    readings.forEach(reading => {
        table.innerHTML += `
            <tr>
                <td>${reading.temperature}</td>
                <td>${reading.humidity}</td>
                <td>${new Date(reading.timestamp).toLocaleString()}</td>
            </tr>
        `;
    });
}

async function loadAll() {
    const response = await fetch("/api/readings");
    const readings = await response.json();

    const table = document.getElementById("allReadingsTable");
    table.innerHTML = "";

    readings.forEach(reading => {
        table.innerHTML += `
            <tr>
                <td>${reading.temperature}</td>
                <td>${reading.humidity}</td>
                <td>${new Date(reading.timestamp).toLocaleString()}</td>
            </tr>
        `;
    });
}

async function fetchNow() {
    const response = await fetch("/api/readings/fetch-now", {
        method: "POST"
    });

    if (response.ok) {
        await loadCurrent();
        await loadLast24();
        await loadAll();
    } else {
        alert("Error fetching weather data");
    }
}

document.getElementById("fetchBtn").addEventListener("click", fetchNow);

loadCurrent();
loadLast24();
loadAll();
