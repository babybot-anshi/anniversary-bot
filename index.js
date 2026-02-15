const TelegramBot = require('node-telegram-bot-api');
const cron = require('node-cron');

// Get values from Railway environment variables
const token = process.env.BOT_TOKEN;
const chatId = process.env.CHAT_ID;

const bot = new TelegramBot(token, { polling: true });

// Anniversary date
const anniversaryDate = new Date('2026-04-30T00:00:00');

// Cute message generator
function getMessage(daysLeft) {
  if (daysLeft === 0) {
    return `0 days lefttt 😭💖

Happy Anniversary my dadda, my bubbu, my love, my strong boy 🥹💋

Your baby loves you sooo muchhh.
Thank you for all the hugs, kisses and for handling your naughty baby 😌💗

Forever yours,
Your mumma, wifey, anshi 💍💕`;
  }

  const messages = [
    `Good morning dadda 😚💖 ${daysLeft} days left until I attack you with unlimited hugs and kisses 😌💋`,
    `Bubbu 😭💗 only ${daysLeft} days left… your baby is counting every second.`,
    `My strong boy 😌 ${daysLeft} days more and your shona betu will officially celebrate loving you again.`,
    `Hubbyyyy 💍 ${daysLeft} days left… ready for rasmalai, pizza fights and dosa dates? 😋`,
    `Sahil 😏 ${daysLeft} days left… and I’m still your cutest problem.`,
    `Dadda 🥺 ${daysLeft} days left… come handle your baby.`,
    `My love 💕 ${daysLeft} days left… more kisses pending.`,
    `Suar lamhar damad 😤💗 ${daysLeft} days left… I still love you the most.`,
    `Good morninggg my boyfrie 😚 ${daysLeft} days until I beat you with love again.`,
    `Dadda 😌 ${daysLeft} days left… your baby is behaving today (maybe).`
  ];

  return messages[Math.floor(Math.random() * messages.length)];
}

// Schedule at 9:00 AM everyday
cron.schedule('0 9 * * *', () => {
  const today = new Date();
  const diffTime = anniversaryDate - today;
  const daysLeft = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const message = getMessage(daysLeft);
  bot.sendMessage(chatId, message);
}, {
  timezone: "Asia/Kolkata"
});

console.log("Anniversary bot is running 💖");
