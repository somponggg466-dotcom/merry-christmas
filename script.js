document.getElementById("btn").addEventListener("click", function () {
    const msg = [
        "🎁 Hope your holidays are filled with joy!",
        "✨ May your Christmas sparkle with love!",
        "🎄 Wishing you warmth and happiness!",
        "🎅 Merry Christmas and Happy New Year!",
        "❄️ Enjoy this magical season!"
    ];

    const randomMsg = msg[Math.floor(Math.random() * msg.length)];

    document.getElementById("message").textContent = randomMsg;
});
