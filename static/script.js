// Функция для прокрутки чата вниз
function scrollChatToBottom() {
    const chatBox = document.getElementById('chat-box');
    if (chatBox) {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

// Прокручиваем вниз при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    scrollChatToBottom();
});

// Обработка отправки сообщения
document.getElementById('chat-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const userMessage = input.value.trim();
    if (!userMessage) return;

    // Display user message
    chatBox.innerHTML += `<div class="message user"><strong>Вы:</strong> ${userMessage}</div>`;
    scrollChatToBottom();
    input.value = '';

    // Send to backend (adjust endpoint as needed)
    const response = await fetch('/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: userMessage})
    });
    const data = await response.json();

    // Display LLM response
    chatBox.innerHTML += `<div class="message llm"><strong>Консультант:</strong> ${data.reply}</div>`;
    scrollChatToBottom();
});