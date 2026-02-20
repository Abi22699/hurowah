
const mysql = require('mysql2/promise');

const connectionString = process.env.DATABASE_URL || 'mysql://root:@localhost:3306/hyrowah_db';

async function main() {
  // Create a connection
  const connection = await mysql.createConnection(connectionString);

  try {
    console.log('Seeding authentic Chennai data...');

    // Vendors (10)
    const vendors = [
      { name: 'Chennai Water Supply Co.', phone: '9840012345', charge: 1200, emp: 15, income: 85000, area: 'Anna Nagar' },
      { name: 'Velachery Tank Cleaners', phone: '9884567890', charge: 800, emp: 6, income: 45000, area: 'Velachery' },
      { name: 'Adyar Aqua Solutions', phone: '9444112233', charge: 1500, emp: 10, income: 70000, area: 'Adyar' },
      { name: 'T. Nagar H2O Keepers', phone: '9962334455', charge: 1000, emp: 8, income: 60000, area: 'T. Nagar' },
      { name: 'Mylapore Maintenance Services', phone: '9841098765', charge: 950, emp: 5, income: 40000, area: 'Mylapore' },
      { name: 'OMR Water Experts', phone: '9790123456', charge: 1800, emp: 20, income: 120000, area: 'Thoraipakkam' },
      { name: 'Chromepet Clean Team', phone: '9677054321', charge: 750, emp: 4, income: 35000, area: 'Chromepet' },
      { name: 'Vadapalani Tank Service', phone: '9500067890', charge: 1100, emp: 7, income: 55000, area: 'Vadapalani' },
      { name: 'Porur Aqua Care', phone: '9940024680', charge: 900, emp: 6, income: 42000, area: 'Porur' },
      { name: 'Tambaram Water Works', phone: '9884413579', charge: 850, emp: 8, income: 48000, area: 'Tambaram' }
    ];

    // Ensure table exists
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

    for (const v of vendors) {
      await connection.query(`
        INSERT INTO vendors (name, phone, cleaning_charge, num_employees, monthly_income, area_covering)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [v.name, v.phone, v.charge, v.emp, v.income, v.area]);
    }
    console.log('Added 10 Vendors.');

    // Customers (20)
    const customers = [
      { name: 'Ravi Kumar', phone: '9840011111', email: 'ravi.k@gmail.com', tank: '1000L', type: false, houses: 1, area: 'Besant Nagar' },
      { name: 'Senthil Nathan', phone: '9884522222', email: 'senthil.n@yahoo.com', tank: '5000L', type: true, houses: 12, area: 'Ashok Nagar' },
      { name: 'Deepa Lakshmi', phone: '9444133333', email: 'deepa.l@hotmail.com', tank: '2000L', type: false, houses: 1, area: 'Koyambedu' },
      { name: 'Karthik Raja', phone: '9962344444', email: 'karthik.r@gmail.com', tank: '10000L', type: true, houses: 24, area: 'Nungambakkam' },
      { name: 'Meena Kumari', phone: '9841055555', email: 'meena.k@outlook.com', tank: '1500L', type: false, houses: 1, area: 'Saidapet' },
      { name: 'Balaji Srinivasan', phone: '9790166666', email: 'balaji.s@gmail.com', tank: '3000L', type: true, houses: 8, area: 'Thiruvanmiyur' },
      { name: 'Anita George', phone: '9677077777', email: 'anita.g@yahoo.com', tank: '1000L', type: false, houses: 1, area: 'Egmore' },
      { name: 'Vijay Chander', phone: '9500088888', email: 'vijay.c@gmail.com', tank: '8000L', type: true, houses: 16, area: 'Kilpauk' },
      { name: 'Lakshmi Narayanan', phone: '9940099999', email: 'lakshmi.n@hotmail.com', tank: '2000L', type: false, houses: 1, area: 'Triplicane' },
      { name: 'Suresh Babu', phone: '9884400000', email: 'suresh.b@gmail.com', tank: '12000L', type: true, houses: 30, area: 'Royapettah' },
      { name: 'Priya Dharshini', phone: '9176012121', email: 'priya.d@gmail.com', tank: '1500L', type: false, houses: 1, area: 'West Mambalam' },
      { name: 'Ganesh Ram', phone: '9003023232', email: 'ganesh.r@yahoo.com', tank: '4000L', type: true, houses: 10, area: 'Kodambakkam' },
      { name: 'Divya Swaminathan', phone: '9952034343', email: 'divya.s@hotmail.com', tank: '1000L', type: false, houses: 1, area: 'Mandaveli' },
      { name: 'Arun Prakash', phone: '9840945454', email: 'arun.p@gmail.com', tank: '25000L', type: true, houses: 50, area: 'Perungudi' },
      { name: 'Swetha Menon', phone: '9789056565', email: 'swetha.m@outlook.com', tank: '2000L', type: false, houses: 1, area: 'Sholinganallur' },
      { name: 'Rajesh Kannan', phone: '9600067676', email: 'rajesh.k@gmail.com', tank: '6000L', type: true, houses: 15, area: 'Madipakkam' },
      { name: 'Vani Shree', phone: '9566078787', email: 'vani.s@yahoo.com', tank: '1200L', type: false, houses: 1, area: 'Nanganallur' },
      { name: 'Murali Krishnan', phone: '9443089898', email: 'murali.k@gmail.com', tank: '15000L', type: true, houses: 35, area: 'Pallavaram' },
      { name: 'Anand Kumar', phone: '9123090909', email: 'anand.k@hotmail.com', tank: '1800L', type: false, houses: 1, area: 'Guindy' },
      { name: 'Revathi Santhosh', phone: '9960101010', email: 'revathi.s@gmail.com', tank: '5000L', type: true, houses: 12, area: 'Alwarpet' }
    ];

    // Ensure table exists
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

    for (const c of customers) {
      await connection.query(`
        INSERT INTO customers (name, email, phone, tank_size, is_apartment, num_houses, area)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [c.name, c.email, c.phone, c.tank, c.type, c.houses, c.area]);
    }
    console.log('Added 20 Customers.');

    console.log('Seeding completed successfully.');

  } catch (err) {
    console.error('Error seeding data:', err);
  } finally {
    await connection.end();
  }
}

main();
