const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

let users = {};
let gameNumber = null;

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot pronto!');
});

function addXP(user) {
    if (!users[user]) {
        users[user] = { xp: 0 };
    }
    users[user].xp += 5;
}

client.on('message', msg => {
    const user = msg.author || msg.from;
    const text = msg.body.toLowerCase();

    addXP(user);

    if (text === '!xp') {
        msg.reply(`⭐ XP: ${users[user].xp}`);
    }

    if (text === '!jogo') {
        gameNumber = Math.floor(Math.random() * 10) + 1;
        msg.reply('🎲 Adivinhe de 1 a 10');
    }

    if (gameNumber && !isNaN(text)) {
        if (parseInt(text) === gameNumber) {
            msg.reply('🎉 Acertou! +20 XP');
            users[user].xp += 20;
            gameNumber = null;
        }
    }
});

client.initialize();
