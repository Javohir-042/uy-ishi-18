import studentsModel from '../services/students.service.js';

class StudentsController {
    async create(ctx) {
        const existsEmail = await studentsModel.findOne('fullName', ctx.request.body.email);
        if(existsEmail) {
            ctx.throw(409 ,'FullName arder olready exists');
        }
        const newStudents = await studentsModel.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = newStudents;
    }

    async findAll(ctx) {
        const students = await studentsModel.findAll();
        ctx.status = 200,
        ctx.body = students;
    }

    async findById(ctx) {
        const student = await studentsModel.findById(ctx.params.id);
        if(!student){
            ctx.throw(404,'User not found');
        }
        ctx.status = 200,
        ctx.body = student;
    }

    async update(ctx){
        const students = await studentsModel.update(ctx.params.id, ctx.request.body);
        if(!students){
            ctx.throw(404, 'User not found');
        }
        ctx.status = 200,
        ctx.body = students;
    }

    async delete(ctx){
        const student = await studentsModel.delete(ctx.params.id);
        if(!student){
            ctx.throw(404, 'User not found');
        }
        ctx.status = 200,
        ctx.body = {};
    }
}

export default new StudentsController();