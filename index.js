const Koa = require('koa');
const Router = require('koa-router');
const cors = require('koa-cors');

const app = new Koa();
const router = new Router();

app.use(cors());

// Успешный ответ
router.get('/data', (ctx) => {
  ctx.body = { status: 'ok', data: 'Данные успешно получены!' };
});

// Ошибка 500
router.get('/error', (ctx) => {
  ctx.status = 500;
  ctx.body = { error: 'Internal Server Error' };
});

// Бесконечная загрузка (зависает на 60 секунд)
router.get('/loading', async (ctx) => {
  await new Promise((resolve) => setTimeout(resolve, 60000));
  ctx.body = { status: 'ok' };
});

app.use(router.routes());
app.use(router.allowedMethods());

const PORT = process.env.PORT || 7070;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
