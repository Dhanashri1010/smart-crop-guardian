// General UI functionality with authentication
const API_BASE_URL = 'http://localhost:5000/api';

// Get auth token
function getAuthToken() {
    return localStorage.getItem('authToken');
}

// Make authenticated request
async function apiRequest(endpoint, options = {}) {
    const token = getAuthToken();
    
    if (!token) {
        window.location.href = 'login.html';
        throw new Error('Not authenticated');
    }
    
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers
    };
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });
    
    if (response.status === 401) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
        throw new Error('Session expired');
    }
    
    return response;
}

// Show message function
function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `message ${type}`;
        setTimeout(() => {
            if (messageDiv) {
                messageDiv.textContent = '';
                messageDiv.className = 'message';
            }
        }, 5000);
    } else {
        alert(message);
    }
}

// Disease detection API call with authentication
async function detectDisease() {
    const imageInput = document.getElementById('imageInput');
    const cropType = document.getElementById('cropType');
    
    if (!imageInput.files || imageInput.files.length === 0) {
        showMessage('Please select an image', 'error');
        return;
    }
    
    const fileName = imageInput.files[0].name;
    const button = document.getElementById('detectBtn');
    const originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    
    try {
        const response = await apiRequest('/predict-disease', {
            method: 'POST',
            body: JSON.stringify({
                imageName: fileName,
                cropType: cropType.value
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayResults(data.data);
            showMessage('Analysis complete!', 'success');
        } else {
            showMessage(data.message || 'Detection failed', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage(error.message || 'Failed to connect to server', 'error');
    } finally {
        button.disabled = false;
        button.innerHTML = originalText;
    }
}

// Display enhanced detection results
function displayResults(data) {
    const resultsSection = document.getElementById('resultsSection');
    if (!resultsSection) return;
    
    const diseaseName = document.getElementById('diseaseName');
    const confidence = document.getElementById('confidence');
    const riskLevel = document.getElementById('riskLevel');
    const solution = document.getElementById('solution');
    const recommendations = document.getElementById('recommendations');
    
    if (diseaseName) diseaseName.innerHTML = `<strong>${data.disease}</strong>`;
    if (confidence) confidence.textContent = data.confidence;
    if (riskLevel) {
        riskLevel.textContent = data.riskLevel;
        riskLevel.style.color = data.riskLevel === 'Critical' ? '#dc3545' : 
                                data.riskLevel === 'High' ? '#fd7e14' :
                                data.riskLevel === 'Medium' ? '#ffc107' : '#28a745';
    }
    if (solution) solution.textContent = data.solution;
    
    if (recommendations) {
        recommendations.innerHTML = '';
        data.recommendations.forEach(rec => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check-circle"></i> ${rec}`;
            recommendations.appendChild(li);
        });
    }
    
    // Add symptoms if available
    if (data.symptoms && data.symptoms.length > 0 && document.querySelector('.result-card')) {
        const symptomsDiv = document.createElement('div');
        symptomsDiv.className = 'symptoms-section';
        symptomsDiv.innerHTML = `
            <strong>Symptoms:</strong>
            <ul>${data.symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
        `;
        const resultCard = document.querySelector('.result-card');
        const firstItem = resultCard.querySelector('.result-item');
        if (firstItem) {
            resultCard.insertBefore(symptomsDiv, firstItem);
        }
    }
    
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Save to recent predictions
    saveRecentPrediction(data);
}

// Weather analysis API call with authentication
async function analyzeWeather() {
    const temperature = document.getElementById('temperature');
    const humidity = document.getElementById('humidity');
    const rainfall = document.getElementById('rainfall');
    
    if (!temperature.value || !humidity.value || !rainfall.value) {
        showMessage('Please fill all weather parameters', 'error');
        return;
    }
    
    const button = document.getElementById('analyzeBtn');
    const originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    
    try {
        const response = await apiRequest('/predict-weather', {
            method: 'POST',
            body: JSON.stringify({
                temperature: parseFloat(temperature.value),
                humidity: parseFloat(humidity.value),
                rainfall: parseFloat(rainfall.value)
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayWeatherResults(data.data);
            showMessage('Weather analysis complete!', 'success');
        } else {
            showMessage(data.message || 'Analysis failed', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage(error.message || 'Failed to connect to server', 'error');
    } finally {
        button.disabled = false;
        button.innerHTML = originalText;
    }
}

// Display enhanced weather results
function displayWeatherResults(data) {
    const resultsDiv = document.getElementById('weatherResults');
    if (!resultsDiv) return;
    
    const riskLevel = document.getElementById('riskLevel');
    const diseaseProb = document.getElementById('diseaseProb');
    const riskFactors = document.getElementById('riskFactors');
    const weatherRecs = document.getElementById('weatherRecs');
    
    if (riskLevel) {
        riskLevel.innerHTML = `<i class="fas fa-thermometer-half"></i> ${data.risk} Risk (Score: ${data.riskScore || 'N/A'}/100)`;
        riskLevel.className = `risk-level ${(data.risk || '').toLowerCase()}`;
    }
    
    if (diseaseProb) {
        diseaseProb.innerHTML = `<strong>${data.diseaseProbability}</strong><br>
                                <small>${data.specificDiseaseRisk || 'Monitor conditions'}</small>`;
    }
    
    if (riskFactors) {
        riskFactors.innerHTML = '';
        data.riskFactors.forEach(factor => {
            const li = document.createElement('li');
            li.innerHTML = factor;
            riskFactors.appendChild(li);
        });
    }
    
    if (weatherRecs) {
        weatherRecs.innerHTML = '';
        data.recommendations.forEach(rec => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-seedling"></i> ${rec}`;
            weatherRecs.appendChild(li);
        });
    }
    
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Save recent prediction
function saveRecentPrediction(data) {
    let predictions = JSON.parse(localStorage.getItem('recentPredictions') || '[]');
    predictions.unshift({
        disease: data.disease,
        date: new Date().toISOString(),
        riskLevel: data.riskLevel,
        confidence: data.confidence
    });
    predictions = predictions.slice(0, 10);
    localStorage.setItem('recentPredictions', JSON.stringify(predictions));
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication for protected pages
    const protectedPages = ['detect.html', 'weather.html', 'chatbot.html', 'analytics.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !localStorage.getItem('authToken')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Upload area functionality
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('imageInput');
    
    if (uploadArea && imageInput) {
        uploadArea.addEventListener('click', () => {
            imageInput.click();
        });
        
        imageInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                const fileName = e.target.files[0].name;
                uploadArea.querySelector('p').textContent = `Selected: ${fileName}`;
            }
        });
    }
    
    // Attach event listeners
    const detectBtn = document.getElementById('detectBtn');
    if (detectBtn) {
        detectBtn.addEventListener('click', detectDisease);
    }
    
    const analyzeBtn = document.getElementById('analyzeBtn');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeWeather);
    }
});