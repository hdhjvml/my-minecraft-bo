const mineflayer = require('mineflayer');
const http = require('http');

// تشغيل سيرفر وهمي صغير حتى موقع Render ما يغلق البوت
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Bot is Alive!\n');
});
server.listen(process.env.PORT || 3000, () => {
    console.log('Web server is running!');
});

// إعدادات اتصال البوت بالسيرفر مالتك
const bot = mineflayer.createBot({
    host: 'Lifesteel111.aternos.me', // سيرفرك
    port: 43361,                     // بورت السيرفر
    username: 'Rida_Bot',            // اسم البوت
    version: '1.20.4'                // إصدار السيرفر
});

bot.on('spawn', () => {
    console.log('البوت دخل السيرفر بنجاح!');
    setTimeout(() => {
        bot.chat('/register Rida1234 Rida1234');
        bot.chat('/login Rida1234 Rida1234');
    }, 2000);
});

bot.on('chat', (username, message) => {
    if (username === bot.username) return;
    if (message === 'وينك') {
        bot.chat('أنا هنا شغال 24 ساعة!');
    }
});

bot.on('end', () => {
    console.log('انقطع الاتصال، جاري إعادة الدخول بعد 30 ثانية...');
    setTimeout(() => {
        process.exit(1); 
    }, 30000);
});

bot.on('error', (err) => console.log(err));
