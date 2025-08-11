import Router from "@koa/router";
import controller from '../Controllers/students.controller.js';

const router = new Router({ prefix: `/students`});

router
    .post('/', controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', controller.update)
    .delete('/:id', controller.delete)


export default router;