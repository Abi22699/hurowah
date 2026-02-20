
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
            // Ensure 'users' table exists. 
            // MySQL syntax: INT AUTO_INCREMENT, TIMESTAMP, etc.
            await connection.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role VARCHAR(50) DEFAULT 'admin',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

            // Check if user already exists
            const [existingUsers]: any = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
            if (existingUsers.length > 0) {
                return NextResponse.json({ message: 'User already exists' }, { status: 409 });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Insert user
            const [result]: any = await connection.query(
                'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
                [email, hashedPassword, 'admin']
            );

            // Fetch the created user
            const [newUser]: any = await connection.query('SELECT id, email, role FROM users WHERE id = ?', [result.insertId]);

            return NextResponse.json({ message: 'Admin registered successfully', user: newUser[0] }, { status: 201 });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
