const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Manually parse .env.local to avoid needing dotenv package
let connectionString = process.env.DATABASE_URL;

if (!connectionString && fs.existsSync('.env.local')) {
    const envConfig = fs.readFileSync('.env.local', 'utf8');
    const lines = envConfig.split('\n');
    for (const line of lines) {
        if (line.startsWith('DATABASE_URL=')) {
            connectionString = line.split('=')[1].trim();
            // Remove quotes if present
            if (connectionString.startsWith('"') && connectionString.endsWith('"')) {
                connectionString = connectionString.slice(1, -1);
            }
            break;
        }
    }
}

async function testConnection() {
    console.log('Testing MySQL connection...');
    console.log('URL:', connectionString);

    try {
        const connection = await mysql.createConnection(connectionString);
        console.log('✅ Successfully connected to MySQL database!');

        const [rows] = await connection.query('SELECT NOW() as now');
        console.log('Database time:', rows[0].now);

        await connection.end();
    } catch (err) {
        console.error('❌ Connection failed:', err.message);
        console.log('Please check your DATABASE_URL in .env.local');
    }
}

testConnection();
