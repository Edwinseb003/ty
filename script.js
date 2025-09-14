document.addEventListener('DOMContentLoaded', () => {

    // --- Chatbot Elements ---
    const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatbotBtn = document.getElementById('close-chatbot-btn');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInputForm = document.getElementById('chatbot-input-form');
    const chatbotInput = document.getElementById('chatbot-input');

    // --- Event Listeners ---
    chatbotToggleBtn.addEventListener('click', () => {
        chatbotContainer.classList.toggle('open');
    });

    closeChatbotBtn.addEventListener('click', () => {
        chatbotContainer.classList.remove('open');
    });

    chatbotInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userInput = chatbotInput.value.trim();
        if (userInput) {
            addUserMessage(userInput);
            chatbotInput.value = '';
            getBotResponse(userInput);
        }
    });

    // --- Functions ---
    
    /**
     * Appends a user's message to the chat window.
     * @param {string} message - The message from the user.
     */
    function addUserMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.className = 'user-message';
        messageElement.textContent = message;
        chatbotMessages.appendChild(messageElement);
        scrollToBottom();
    }

    /**
     * Appends a bot's message to the chat window.
     * @param {string} message - The message from the bot.
     */
    function addBotMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.className = 'bot-message';
        messageElement.textContent = message;
        chatbotMessages.appendChild(messageElement);
        scrollToBottom();
    }

    /**
     * Scrolls the chat message container to the latest message.
     */
    function scrollToBottom() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    /**
     * Simulates a bot response based on user input.
     * @param {string} userInput - The user's input string.
     */
    function getBotResponse(userInput) {
        const lowerCaseInput = userInput.toLowerCase();
        let botResponse = "I'm sorry, I'm still learning. Can you please rephrase? For detailed queries, please use our contact form.";

        // Simple keyword-based logic
        if (lowerCaseInput.includes('hello') || lowerCaseInput.includes('hi')) {
            botResponse = 'Hello there! How can I assist you with your web design needs today?';
        } else if (lowerCaseInput.includes('services')) {
            botResponse = 'We offer Web Design, Web Development, AI Integration, and SEO & Marketing. Which one are you interested in?';
        } else if (lowerCaseInput.includes('price') || lowerCaseInput.includes('cost') || lowerCaseInput.includes('quote')) {
            botResponse = 'For a detailed quote, please fill out our contact form with your project details, and our team will get back to you shortly!';
        } else if (lowerCaseInput.includes('contact')) {
            botResponse = 'You can reach us via the contact form on our page or email us at contact@aidesign.com.';
        } else if (lowerCaseInput.includes('portfolio') || lowerCaseInput.includes('work')) {
            botResponse = "You can see our recent work in the Portfolio section. We're proud of the results we deliver!";
        } else if (lowerCaseInput.includes('thanks') || lowerCaseInput.includes('thank you')) {
            botResponse = "You're welcome! Is there anything else I can help you with?";
        }

        // Simulate thinking time before responding
        setTimeout(() => {
            addBotMessage(botResponse);
        }, 1000);
    }

});