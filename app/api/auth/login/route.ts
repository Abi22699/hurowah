
import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ message: 'Email and password required' }, { status: 400 });
        }

        const connection = await pool.getConnection();
        try {
            // Create table if not exists (Basic check)
            await connection.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role VARCHAR(50) DEFAULT 'admin',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

            const [rows]: any = await connection.query('SELECT * FROM users WHERE email = ?', [email]);

            if (rows.length === 0) {
                return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
            }

            const user = rows[0];
            const match = await bcrypt.compare(password, user.password);

            if (!match) {
                return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
            }

            // In a real application, you would generate a JWT token here and set it in a cookie.
            // For this simplified version, we'll return success and the frontend can set a simple flag/cookie.
            return NextResponse.json({ message: 'Login successful', role: user.role, email: user.email }, { status: 200 });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
