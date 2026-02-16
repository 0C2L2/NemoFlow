async function testWebhook() {
    const baseUrl = 'http://localhost:3001/instagram/webhook';

    console.log('--- 1. Testing Webhook Verification (GET) ---');
    try {
        const params = new URLSearchParams({
            'hub.mode': 'subscribe',
            'hub.verify_token': 'my_verify_token',
            'hub.challenge': '123456789'
        });

        const res = await fetch(`${baseUrl}?${params}`);
        const text = await res.text();

        if (res.ok && text === '123456789') {
            console.log('✅ Verification SUCCESS: Challenge returned correctly.');
        } else {
            console.error(`❌ Verification FAILED. Status: ${res.status}, Body: ${text}`);
        }
    } catch (e) {
        console.error('❌ Verification Error:', e.message);
    }

    console.log('\n--- 2. Testing Webhook Event (POST) - Matched Keyword ---');
    try {
        const payload = {
            object: 'instagram',
            entry: [
                {
                    id: '123',
                    time: 123456,
                    messaging: [
                        {
                            sender: { id: 'user_123' },
                            message: { text: 'This is the final test' }
                        }
                    ]
                }
            ]
        };

        const res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const text = await res.text();
        if (res.ok) {
            console.log(`✅ Event Post SUCCESS. Status: ${res.status}, Body: ${text}`);
        } else {
            console.error(`❌ Event Post FAILED. Status: ${res.status}, Body: ${text}`);
        }

    } catch (e) {
        console.error('❌ Event Post Error:', e.message);
    }
}

testWebhook();
