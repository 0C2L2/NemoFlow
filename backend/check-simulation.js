async function checkSimulation() {
    const url = 'http://localhost:3001/instagram/simulate';
    const keyword = 'final'; // Should match 'Final Test' flow

    console.log(`Testing Simulation with keyword: "${keyword}"`);

    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: `This is the ${keyword} test` })
        });

        const data = await res.json();
        console.log('--- Simulation Result ---');
        console.log(JSON.stringify(data, null, 2));

        if (data.matched && data.flowName === 'Final Test') {
            console.log('✅ Simulation Success! Correct flow trigger.');
        } else {
            console.error('❌ Simulation Failed or No Match.');
        }

    } catch (e) {
        console.error('❌ Network Error:', e);
    }
}

checkSimulation();
