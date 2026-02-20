
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(req: Request) {
    try {
        const { name, phone, cleaningCharge, numEmployees, monthlyIncome, areaCovering } = await req.json();

        if (!name || !phone || !cleaningCharge || !areaCovering) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        const connection = await pool.getConnection();
        try {
            await connection.query(`
        CREATE TABLE IF NOT EXISTS vendors (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          phone VARCHAR(50) NOT NULL,
          cleaning_charge NUMERIC(10, 2),
          num_employees INTEGER,
          monthly_income NUMERIC(10, 2),
          area_covering VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

            const query = `
        INSERT INTO vendors (name, phone, cleaning_charge, num_employees, monthly_income, area_covering)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
            const values = [name, phone, cleaningCharge, numEmployees, monthlyIncome, areaCovering];

            const [result]: any = await connection.query(query, values);

            return NextResponse.json({ message: 'Vendor registered successfully', id: result.insertId }, { status: 201 });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
