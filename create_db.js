const { Client } = require('pg');
require('dotenv').config();

async function createDatabase() {
    const client = new Client({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 5432,
        database: 'postgres' // Connect to default postgres DB
    });

    try {
        await client.connect();
        console.log('Connected to PostgreSQL default database...');
        
        // Check if database exists
        const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'supply_chain_db'");
        if (res.rowCount === 0) {
            console.log('Creating database supply_chain_db...');
            await client.query('CREATE DATABASE supply_chain_db');
            console.log('✅ Database created successfully!');
        } else {
            console.log('Database supply_chain_db already exists.');
        }
    } catch (err) {
        console.error('❌ Error creating database:', err.message);
    } finally {
        await client.end();
    }
}

createDatabase();
