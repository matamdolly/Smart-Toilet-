/**
 * Smart Toilet Demo - Application Logic
 */

// --- Variables ---
let phChart, glucoseChart;

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Hide splash screen and show login after 2 seconds
    setTimeout(() => {
        document.getElementById("splash").classList.add("hidden");
        document.getElementById("login").classList.remove("hidden");
    }, 2000);
});

// --- Authentication ---
function login() {
    const pinInput = document.getElementById("pin").value;
    
    // Using CONFIG.USER_PIN from config.js instead of hardcoding
    if (pinInput === CONFIG.USER_PIN) {
        document.getElementById("login").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");

        updateTime();
        setInterval(updateTime, 1000);
    } else {
        alert("Wrong PIN. Please try again.");
    }
}

// Prefill PIN for ease of use in demo (Optional/Can be removed)
function selectUser(user) {
    console.log(`User selected: ${user}`);
    // In a real app, you would load user-specific data here.
}

// --- Navigation & UI ---
function toggleMembers() {
    document.getElementById("membersList").classList.toggle("hidden");
}

function showPage(pageId) {
    const pages = ["home", "history", "alerts", "reports", "settings", "device"];
    pages.forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });
    document.getElementById(pageId).classList.remove("hidden");
}

function selectMember(name, btn) {
    document.querySelectorAll(".members button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    generateDemo(); // Generate new data for the selected member
}

function updateTime() {
    const d = new Date();
    document.getElementById("datetime").innerText = `${d.toDateString()} | ${d.toLocaleTimeString()}`;
}

// --- Data Generation ---
function generateDemo() {
    const ph = (6 + Math.random() * 2).toFixed(1);
    const temp = (35 + Math.random() * 3).toFixed(1);
    const glucose = Math.random() > 0.5 ? 1 : 0;

    let status = glucose === 0 ? "Healthy" : (ph > 7.5 ? "Critical" : "Warning");
    let statusColorClass = status === "Healthy" ? "text-success" : (status === "Warning" ? "text-warning" : "text-danger");

    // Update DOM
    document.getElementById("ph").innerText = ph;
    document.getElementById("temp").innerText = temp;
    document.getElementById("glucose").innerText = glucose;

    document.getElementById("risk").innerHTML = `Status: <span class='${statusColorClass}'>${status}</span>`;

    updateCharts();
}

// --- Charts Logic (Requires Chart.js) ---
function updateCharts() {
    const phCtx = document.getElementById("phChart").getContext("2d");
    const glCtx = document.getElementById("glucoseChart").getContext("2d");

    // Destroy existing charts to prevent rendering overlapping graphs
    if (phChart) phChart.destroy();
    if (glucoseChart) glucoseChart.destroy();

    // pH Line Chart
    phChart = new Chart(phCtx, {
        type: 'line',
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "pH Level",
                data: [6.5, 6.8, 7.0, 6.7, 7.2, 6.9, 7.0],
                borderColor: '#38bdf8',
                tension: 0.3
            }]
        }
    });

    // Glucose Bar Chart
    glucoseChart = new Chart(glCtx, {
        type: 'bar',
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Glucose Present (1=Yes, 0=No)",
                data: [0, 1, 0, 1, 0, 1, 0],
                backgroundColor: '#ef4444'
            }]
        }
    });
}
