import { Pool } from "pg";

const db = new Pool({
    connectionString: 'postgres://postgres:1234@localhost:5432/uy_ishi_18'
});

db.on('error', (err) => {
    console.log('Error on connecting to the database', err);
    process.exit(1);
});

export default db;