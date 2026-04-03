
const items = document.querySelectorAll(".menu-item");

items.forEach(item => {
    item.addEventListener("click", () => {
        // remove active from all
        items.forEach(i => i.classList.remove("active"));

        // add active to clicked
        item.classList.add("active");
    });
});

const role = document.getElementById("role");
const icon = document.querySelector(".role-wrapper i");

role.addEventListener("change", () => {
    if (role.value === "admin") {
        icon.className = "bi bi-person-fill";
    } else {
        icon.className = "bi bi-eye";
    }
});


const ctx = document.getElementById('balanceChart').getContext('2d');

const balanceChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'sat', 'sun'],
        datasets: [{
            label: 'Balance',
            data: [600, 900, 1200, 1100, 1300, 1250, 1400],
            borderColor: '#1E3A8A',
            backgroundColor: 'rgba(30, 58, 138, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#1E3A8A'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const ctx2 = document.getElementById('spendingChart');

if (ctx2) {
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: [
                'Food',
                'Shopping',
                'Bills',
                'Travel',
                'Entertainment',
                'Health'
            ],
            datasets: [{
                data: [500, 800, 300, 400, 250, 200],
                backgroundColor: [
                    '#1E3A8A', // blue
                    '#22C55E', // green
                    '#EF4444', // red
                    '#F59E0B', // yellow
                    '#8B5CF6', // purple
                    '#06B6D4'  // cyan
                ],
                borderWidth: 0
            }]
        },
        options: {
             responsive: true,
    maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}