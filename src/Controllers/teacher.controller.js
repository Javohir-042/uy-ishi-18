import teacherModel from '../services/teacher.service.js';

class TeacherController {
    async create(ctx) {
        const existsEmail = await teacherModel.findOne('teacher_name', ctx.request.body.teacher_name);
        if(existsEmail) {
            ctx.throw(409, 'Teacher_name alrady exists');
        }

        const newTeacher = await teacherModel.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = newTeacher;
    }

    async findAll(ctx) {
        const teachers = await teacherModel.findAll();
        ctx.status = 200;
        ctx.body = teachers;
    }

    async findById(ctx) {
        const teachers = await teacherModel.findById(ctx.params.id);
        if(!teachers) {
            ctx.throw(404, 'Teacher not found')
        }
        ctx.status = 200;
        ctx.body = teachers;
    }

    async update(ctx) {
        const teachers = await teacherModel.update(ctx.params.id, ctx.request.body);
        if(!teachers) {
            ctx.throw(404, 'Teacher not found');
        }

        ctx.status = 200;
        ctx.body = teachers;
    }

    async delete(ctx) {
        const teacher = await teacherModel.delete(ctx.params.id);
        if(!teacher){
            ctx.throw(404, 'Teacher not found');
        }

        ctx.status = 200,
        ctx.body = {};
    }
}

export default new TeacherController();