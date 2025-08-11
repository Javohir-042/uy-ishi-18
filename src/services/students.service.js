import db from "../db/index.js";

class StudentsService {
    async create(body) {
        const columns = Object.keys(body).join(', ');
        const rows = Object.values(body);
        const values = rows.map((_, i) => `$${i + 1}`);
        const query = `INSERT INTO students (${columns}) VALUES (${values}) RETURNING *`;
        const result = await db.query(query, rows);
        return result.rows[0];
    }

    async findAll() {
        const result = await db.query('SELECT * FROM universt INNER JOIN students ON universt.id = students.universt_id')
        return result.rows;
    }

    async findById(id) {
        const result = await db.query(`SELECT * FROM universt INNER JOIN students ON universt.id = students.universt_id WHERE students.id = $1`,[id] );
        return result.rows[0];
    }

    async findOne(key, value){
        const result = await db.query(`SELECT * FROM students WHERE ${key} = $1 `, [value]);
        return result.rows[0];
    }

    async update(id, body) {
        let query = 'UPDATE students SET ';
        const keys = Object.keys(body);
        const rows = Object.values(body);
        for(let i = 0; i < keys.length ; i++) {
            if(i == keys.length - 1) {
                query += `${keys[i]} = $${i + 1} `;
            } else {
                query += `${keys[i]} = $${i + 1},`;
            }
        }
        
        query += `WHERE id = ${id} RETURNING *`;
        console.log(query)
        const result = await db.query(query, rows);
        return result.rows[0];
    }

    async delete(id){
        const result = await db.query(` DELETE FROM students WHERE id = $1 RETURNING * `,[id]);
        return result.rows[0];
    }
}

export default new StudentsService();