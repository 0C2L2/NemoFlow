const { Client } = require('pg');

const client = new Client({
    connectionString: 'postgresql://nemo:password@127.0.0.1:5432/nemoflow',
});

async function test() {
    try {
        await client.connect();
        console.log('Connected successfully');
        const res = await client.query('SELECT NOW()');
        console.log(res.rows[0]);
        await client.end();
    } catch (err) {
        console.error('Connection error', err);
    }
}

test();
