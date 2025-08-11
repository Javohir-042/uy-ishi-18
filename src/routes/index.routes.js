import Router from '@koa/router';
import studentsRouter from './students.routes.js';
import universtRouter from './universt.routes.js';
import teacherRouter from './teacher.routes.js';

const router = new Router({ prefix: '/api'});

router
    .use(studentsRouter.routes()).use(studentsRouter.allowedMethods())
    .use(universtRouter.routes()).use(universtRouter.allowedMethods())
    .use(teacherRouter.routes()).use(teacherRouter.allowedMethods())

export default router;