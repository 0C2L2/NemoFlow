const https = require('http'); // HTTP, not HTTPS for localhost

function request(path, method, body) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                console.log(`Response Status: ${res.statusCode}`);
                console.log('Response Body:', data);
                resolve(data);
            });
        });

        req.on('error', (error) => {
            console.error(error);
            reject(error);
        });

        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
}

async function test() {
    const email = `test${Date.now()}@example.com`; // Unique email
    console.log('--- Registering ---');
    await request('/auth/register', 'POST', {
        email: email,
        password: 'password123',
        name: 'Test JS User'
    });

    console.log('\n--- Logging in ---');
    await request('/auth/login', 'POST', {
        email: email,
        password: 'password123'
    });
}

test();
