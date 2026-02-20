
import { NextResponse } from 'next/server';
import pool from '@/lib/db';


export async function GET() {
    try {
        const connection = await pool.getConnection();
        try {
            const [customers]: any = await connection.query('SELECT * FROM customers ORDER BY created_at DESC');
            const [vendors]: any = await connection.query('SELECT * FROM vendors ORDER BY created_at DESC');

            return NextResponse.json({
                customers: customers,
                vendors: vendors
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Dashboard data fetch error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
