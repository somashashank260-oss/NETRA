
// ================= CLOCK =================

function updateclock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateclock();
setInterval(updateclock, 1000);


// ================= ROVER DATA =================

const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 18, temperature: 29, distance: 2.4 },
    { id: "R-02", zone: "Admin Block", status: "Offline", battery: 50, temperature: 32, distance: 2.4 },
    { id: "R-03", zone: "R&D block", status: "Offline", battery: 22, temperature: 46, distance: 2.4 },
    { id: "R-04", zone: "C block", status: "Online", battery: 92, temperature: 32, distance: 2.4 },
    { id: "R-05", zone: "Hostel Gate", status: "Online", battery: 92, temperature: 32, distance: 2.4 },
    { id: "R-06", zone: "Food court", status: "Online", battery: 56, temperature: 36, distance: 2.4 }
];


// ================= UPDATE DASHBOARD =================

function updateDashboard() {

    // Calculate online rovers

    const online = rovers.filter(rover => rover.status === "Online").length;

    const onlineCount = document.getElementById("online-count");
    onlineCount.textContent = online + " / " + rovers.length;


    // Calculate average battery

    const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0);

    const average = totalBattery / rovers.length;

    const averageBattery = document.getElementById("average-battery");
    averageBattery.textContent = Math.round(average) + "%";


    // Calculate alerts

    const alertCount = rovers.reduce((count, rover) => {
        return count +
            (rover.battery < 20 ? 1 : 0) +
            (rover.temperature > 35 ? 1 : 0);
    }, 0);

    const alertCountElement = document.getElementById("alert-count");
    alertCountElement.textContent = alertCount;


    // Calculate total distance

    const totalDistance = rovers.reduce((sum, rover) => sum + rover.distance, 0);

    const distanceElement = document.getElementById("distance");
    distanceElement.textContent = totalDistance.toFixed(1) + " Km";

}

updateDashboard();


// ================= RENDER FLEET DATA =================

function renderFleet(roverList) {

    const fleetBody = document.getElementById("fleet-body");

    fleetBody.innerHTML = "";

    for (let rover of roverList) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temperature}°C</td>
        `;

        fleetBody.appendChild(row);
    }
}

renderFleet(rovers);


// ================= ROVER SEARCH =================

const searchInput = document.getElementById("rover-search");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    const filteredRovers = rovers.filter(rover =>
        rover.id.toLowerCase().includes(searchValue) ||
        rover.zone.toLowerCase().includes(searchValue) ||
        rover.status.toLowerCase().includes(searchValue)
    );

    renderFleet(filteredRovers);

});
