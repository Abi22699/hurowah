
import mysql from 'mysql2/promise';


// Create the connection pool. 
// We generally pass the connection string directly.
const pool = mysql.createPool(process.env.DATABASE_URL || '');

export default pool;
