import db from '../db/index.js';

class UniverstServic {
    async create(body) {
        const columns = Object.keys(body).join(', ');
        const rows = Object.values(body);
        const values = rows.map((_, i) => `$${i + 1}`);
        const query = `Insert into universt (${columns}) VALUES (${values}) RETURNING *`;
        const result = await db.query(query, rows);
        return result.rows[0];
    }

    async findAll() {
        const result = await db.query('SELECT * FROM universt ORDER BY ID ASC');
        return result.rows;
    }

    async findById(id) {
        const result = await db.query('SELECT * FROM universt WHERE id = $1', [id]);
        return result.rows[0];
    }

    async findOne(key, value) {
        const result = await db.query(`SELECT * FROM universt WHERE ${key} = $1`, [value]);
        return result.rows[0];
    }

    async update(id, body) {
        if (!body || Object.keys(body).length === 0) {
            throw new Error('Nothing to update');
        }

        const keys = Object.keys(body);
        const values = Object.values(body);

        let query = 'UPDATE universt SET ';
        query += keys.map((k, i) => `${k} = $${i + 1}`).join(', ');
        query += ` WHERE id = $${keys.length + 1} RETURNING *`;

        values.push(Number(id));

        const result = await db.query(query, values);
        return result.rows[0] ?? null;
    }


    async delete(id) {
        const result = await db.query(`DELETE FROM universt WHERE id = $1 RETURNING *`, [id]);
        return result.rows[0];
    }
}

export default new UniverstServic();