// Chatbot functionality
document.addEventListener('DOMContentLoaded', () => {
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (sendBtn && userInput) {
        sendBtn.addEventListener('click', sendMessage);
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Quick question buttons
    const quickBtns = document.querySelectorAll('.quick-btn');
    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            userInput.value = btn.textContent;
            sendMessage();
        });
    });
});

// Send message function
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    userInput.value = '';
    
    // Get bot response
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 500);
}

// Add message to chat
function addMessage(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `${sender}-message`;
    messageDiv.textContent = message;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Bot response logic
function getBotResponse(message) {
    const msg = message.toLowerCase();
    
    // Disease-related queries
    if (msg.includes('leaf spot') || msg.includes('leaf spot treatment')) {
        return "For leaf spot disease:\n1. Remove infected leaves immediately\n2. Apply copper-based fungicide\n3. Ensure proper spacing for air circulation\n4. Water at base of plants to keep leaves dry";
    }
    else if (msg.includes('powdery mildew')) {
        return "To treat powdery mildew:\n1. Apply sulfur or potassium bicarbonate\n2. Increase air circulation\n3. Avoid overhead watering\n4. Remove severely infected plant parts";
    }
    else if (msg.includes('blight')) {
        return "For blight treatment:\n1. Remove infected foliage\n2. Apply chlorothalonil or copper fungicide\n3. Mulch to prevent soil splash\n4. Rotate crops annually";
    }
    else if (msg.includes('rust')) {
        return "To control rust disease:\n1. Remove affected leaves\n2. Apply neem oil\n3. Ensure good air circulation\n4. Avoid overhead irrigation";
    }
    
    // Organic pesticides
    else if (msg.includes('organic pesticide') || msg.includes('natural pesticide')) {
        return "Effective organic pesticides:\n1. Neem oil - effective against many pests\n2. Garlic spray - repels insects\n3. Diatomaceous earth - controls crawling insects\n4. Bacillus thuringiensis (Bt) - for caterpillars\n5. Copper fungicide - for fungal diseases";
    }
    
    // Nutrient deficiency
    else if (msg.includes('nutrient deficiency') || msg.includes('signs of deficiency')) {
        return "Common nutrient deficiency signs:\n- Yellow leaves: Nitrogen deficiency\n- Purple leaves: Phosphorus deficiency\n- Brown leaf edges: Potassium deficiency\n- Stunted growth: Overall nutrient deficiency\n- Yellow between veins: Magnesium deficiency";
    }
    
    // Watering
    else if (msg.includes('watering') || msg.includes('water schedule')) {
        return "Watering guidelines:\n1. Water deeply but less frequently\n2. Water early morning or late evening\n3. Avoid wetting leaves to prevent fungal diseases\n4. Check soil moisture before watering\n5. Use mulch to retain soil moisture";
    }
    
    // Pest control
    else if (msg.includes('pest') || msg.includes('insect')) {
        return "Integrated pest management:\n1. Monitor plants regularly\n2. Encourage beneficial insects\n3. Use physical barriers like row covers\n4. Apply organic pesticides when necessary\n5. Remove infected plants promptly";
    }
    
    // Crop rotation
    else if (msg.includes('crop rotation')) {
        return "Crop rotation benefits:\n1. Prevents soil-borne diseases\n2. Reduces pest populations\n3. Improves soil fertility\n4. Breaks pest life cycles\n5. Practice 3-4 year rotation cycles";
    }
    
    // Weather-related
    else if (msg.includes('weather') && msg.includes('risk')) {
        return "Weather risk factors:\n- High humidity (>80%) increases fungal disease risk\n- Temperatures 20-30°C with high humidity = high risk\n- Extended wet periods promote disease development\n- Use our weather risk analyzer for specific conditions";
    }
    
    // General greetings
    else if (msg.includes('hello') || msg.includes('hi')) {
        return "Hello! I'm your AI farming assistant. How can I help you today? You can ask me about:\n- Disease identification and treatment\n- Organic pesticides\n- Nutrient deficiencies\n- Watering schedules\n- Pest control\n- Crop rotation";
    }
    
    // Default response
    else {
        return "I'm here to help with crop diseases, farming practices, and pest management. Please ask specific questions like:\n- How to treat leaf spot?\n- Best organic pesticides?\n- Signs of nutrient deficiency?\n- Watering schedule for tomatoes?";
    }
}