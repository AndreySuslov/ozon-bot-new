const { Telegraf, Markup } = require('telegraf');

// Твой токен от BotFather (ЖЁСТКО ПРОПИСАН)
const BOT_TOKEN = '8287739932:AAGHodwsGbUDiHH5Iw7q6yjG_8fmthoBrYY';

// URL твоей игры на Vercel
const GAME_URL = 'https://ozon-run-game.vercel.app/';

// Без лишних проверок — просто создаём бота
const bot = new Telegraf(BOT_TOKEN);

// Команда /start
bot.start((ctx) => {
  return ctx.reply(
    'Добро пожаловать в OZON Run!\nНажми кнопку, чтобы запустить игру 🚚',
    Markup.keyboard([
      Markup.button.webApp('▶ Играть', GAME_URL)
    ]).resize()
  );
});

// Команда /play
bot.command('play', (ctx) => {
  return ctx.reply(
    'Запускаем игру 🚚',
    Markup.keyboard([
      Markup.button.webApp('▶ Играть', GAME_URL)
    ]).resize()
  );
});

bot.launch().then(() => {
  console.log('Бот запущен');
});

// Красивое завершение по Ctrl+C
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));