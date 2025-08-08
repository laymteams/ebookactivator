document.getElementById('bookForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const code = document.getElementById('codeInput').value.trim().toUpperCase(); // Убираем пробелы и делаем верхний регистр
    let resultDiv = document.getElementById('result');

    if (!code || code.length !== 6) { // Проверка длины специального кода
        resultDiv.textContent = 'Некорректный код';
        return;
    }

    // Симуляция проверки кода (реализуйте серверную проверку)
    switch(code) {
        case 'BOOK01': redirectToYandexDisk('https://disk.yandex.ru/d/your-book-link-here-1'); break;
        case 'BOOK02': redirectToYandexDisk('https://disk.yandex.ru/i/vsHRxsYUlusi0A'); break;
        default:
            resultDiv.textContent = 'Код неверный или книга отсутствует.';
    }
});

// Функция для перенаправления на Яндекс Диск
function redirectToYandexDisk(link) {
    window.location.href = link;
}
