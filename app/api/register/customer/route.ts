
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(req: Request) {
    try {
        const { name, email, phone, tankSize, isApartment, numHouses, area } = await req.json();

        // Basic validation
        if (!name || !email || !phone || !tankSize || !area) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        const connection = await pool.getConnection();
        try {
            // Create customers table if not exists (Basic ensure pattern, usually handled by migrations)
            await connection.query(`
        CREATE TABLE IF NOT EXISTS customers (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          phone VARCHAR(50) NOT NULL,
          tank_size VARCHAR(50),
          is_apartment BOOLEAN DEFAULT FALSE,
          num_houses INTEGER,
          area VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

            const query = `
        INSERT INTO customers (name, email, phone, tank_size, is_apartment, num_houses, area)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
            const values = [name, email, phone, tankSize, isApartment, numHouses || 0, area];

            const [result]: any = await connection.query(query, values);

            return NextResponse.json({ message: 'Customer registered successfully', id: result.insertId }, { status: 201 });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
