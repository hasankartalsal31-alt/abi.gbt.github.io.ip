document.getElementById('submit-btn').addEventListener('click', sendMessage);

// Enter tuşuna basınca da gönder
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value;
    if (message.trim() === '') return; // Boş mesaj gönderme

    const display = document.getElementById('content-display');

    // Kullanıcı mesajını ekle
    display.innerHTML += `<div class="user-message">${message}</div>`;
    inputField.value = ''; // Girişi temizle

    // --- BURADA YAPAY ZEKA MODELİNİ ÇALIŞTIR ---
    // Örnek bir bot cevabı:
    display.innerHTML += `<div class="ai-response">Yapay zeka bu mesajı düşünüyor... (Kendi modelini buraya bağlamalısın)</div>`;

    // Son mesaja kaydır
    display.scrollTop = display.scrollHeight;
}