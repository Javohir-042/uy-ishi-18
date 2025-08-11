import universtModel from '../services/universt.service.js';

class UniverstController {
    async create(ctx) {
        const existsEmail = await universtModel.findOne('email', ctx.request.body.email);
        if(existsEmail) {
            ctx.throw(409, 'email adres olredy exists');
        }
        const newUniverst = await universtModel.create(ctx.request.body);
        ctx.status = 201,
        ctx.body = newUniverst;
    }

    async findAll(ctx) {
        const universt = await universtModel.findAll();
        ctx.status = 200;
        ctx.body = universt;
    }

    async findById(ctx) {
        const univers = await universtModel.findById(ctx.params.id);
        if(!univers){
            ctx.throw(404, 'univers not found');
        }
        ctx.status = 200,
        ctx.body = univers;
    }

    async update(ctx) {
        const univers = await universtModel.update(ctx.params.id, ctx.request.body);
        if(!univers){
            ctx.throw(404,'univers not found');
        }
        ctx.status = 200;
        ctx.body = univers;
    }

    async delete(ctx){
        const univers = await universtModel.delete(ctx.params.id);
        if(!univers) {
            ctx.throw(404,'univers not found');
        }
        ctx.status = 200,
        ctx.body = {}
    }
}

export default new UniverstController();