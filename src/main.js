import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import { errorHandle } from './middlewares/error.middlewares.js';
import router from './routes/index.routes.js';


const app = new Koa();
const PORT = 3000;

app.use(bodyParser());

app.use(errorHandle);

app.use(router.routes())
    .use(router.allowedMethods())



app.listen(PORT, () => console.log('server running on port', PORT));