
let batteryLevel = 85;
let isCharging = false;

function startCharging() {

    if (isCharging) return;

    isCharging = true;

    const status = document.getElementById("chargingStatus");
    const battery = document.getElementById("battery");
    const mode = document.getElementById("mode");

    status.textContent = "⚡ Adaptive charging started...";
    mode.textContent = "Charging";

    const charging = setInterval(() => {

        if (batteryLevel < 100) {

            batteryLevel++;

            battery.textContent = batteryLevel + "%";

            status.textContent =
                "⚡ Charging in progress: " + batteryLevel + "%";

        } else {

            clearInterval(charging);

            status.textContent = "✓ Charging simulation completed!";
            mode.textContent = "Standby";

            isCharging = false;
        }

    }, 1000);
}


// LIVE TEMPERATURE SIMULATION

function updateTemperature() {

    const temperature = document.getElementById("temperature");

    if (!temperature) return;

    const temp = Math.floor(Math.random() * 5) + 29;

    temperature.textContent = temp + "°C";
const visualTemp = document.getElementById("tempVisualValue");
const tempStatus = document.getElementById("tempStatus");

if (visualTemp) visualTemp.textContent = temp + "°C";

if (tempStatus) {
    tempStatus.textContent = temp >= 33
        ? "Temperature is elevated. Monitor charging conditions."
        : "Temperature is within the normal range.";
}
    if (temp >= 33) {
        temperature.style.color = "#ffb347";
    } else {
        temperature.style.color = "#35e6b0";
    }
}


// BATTERY HEALTH RECOMMENDATION

function batteryRecommendation() {

    const health = 96;

    if (health >= 90) {
        return "Excellent battery condition. Continue adaptive charging.";
    }

    if (health >= 75) {
        return "Good battery condition. Monitor charging temperature.";
    }

    return "Battery health needs attention.";
}


// UPDATE DASHBOARD

setInterval(updateTemperature, 3000);


// DISPLAY CONSOLE INFORMATION

console.log("VoltCare Smart Battery System Initialized");
console.log("Recommendation:", batteryRecommendation());
