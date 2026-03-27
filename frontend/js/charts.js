// Chart.js visualizations
document.addEventListener('DOMContentLoaded', () => {
    createDiseaseChart();
    createRiskChart();
    createMonthlyChart();
});

// Disease distribution chart
function createDiseaseChart() {
    const ctx = document.getElementById('diseaseChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Leaf Blight', 'Powdery Mildew', 'Rust', 'Leaf Spot', 'Healthy'],
            datasets: [{
                data: [35, 25, 20, 15, 5],
                backgroundColor: [
                    '#dc3545',
                    '#ffc107',
                    '#fd7e14',
                    '#20c997',
                    '#28a745'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Most Common Diseases Detected'
                }
            }
        }
    });
}

// Risk level trends chart
function createRiskChart() {
    const ctx = document.getElementById('riskChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'High Risk',
                    data: [2, 3, 5, 8, 12, 18, 25, 30, 28, 20, 12, 5],
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    fill: true
                },
                {
                    label: 'Medium Risk',
                    data: [5, 8, 12, 15, 20, 25, 28, 32, 30, 25, 18, 10],
                    borderColor: '#ffc107',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Monthly Risk Level Trends'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Cases'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Month'
                    }
                }
            }
        }
    });
}

// Monthly disease incidents chart
function createMonthlyChart() {
    const ctx = document.getElementById('monthlyChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Leaf Blight', 'Powdery Mildew', 'Rust', 'Leaf Spot', 'Bacterial Wilt', 'Anthracnose'],
            datasets: [
                {
                    label: 'Reported Cases',
                    data: [45, 38, 32, 28, 22, 18],
                    backgroundColor: '#2e7d32',
                    borderRadius: 5
                },
                {
                    label: 'Previous Month',
                    data: [38, 32, 28, 25, 18, 15],
                    backgroundColor: '#ffc107',
                    borderRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Disease Incidents - Current vs Previous Month'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.raw} cases`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Cases'
                    }
                }
            }
        }
    });
}

// Function to update charts with real data (can be extended)
async function fetchAnalyticsData() {
    try {
        // This would fetch real data from backend
        const response = await fetch('http://localhost:5000/api/analytics');
        if (response.ok) {
            const data = await response.json();
            updateCharts(data);
        }
    } catch (error) {
        console.error('Failed to fetch analytics data:', error);
    }
}

function updateCharts(data) {
    // Update charts with real data
    // This function can be implemented when backend analytics endpoints are added
    console.log('Charts would be updated with:', data);
}