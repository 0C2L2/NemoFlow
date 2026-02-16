async function checkNgrok() {
    const url = 'https://b1658106f155.ngrok-free.app/instagram/webhook?hub.mode=subscribe&hub.challenge=verify_this_url&hub.verify_token=my_verify_token';
    console.log(`Checking URL: ${url}`);

    try {
        const res = await fetch(url);
        const text = await res.text();

        if (res.ok && text === 'verify_this_url') {
            console.log('✅ Ngrok Tunnel is WORKING! Challenge verification passed.');
        } else {
            console.error(`❌ Ngrok Check Failed. Status: ${res.status}, Body: "${text}"`);
        }
    } catch (e) {
        console.error('❌ Network Error:', e.cause || e.message);
    }
}

checkNgrok();
