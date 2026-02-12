const apis = [
    { name: "1. ipapi.co (Current)", url: "https://ipapi.co/json/" },
    { name: "2. ipwho.is (Recommended)", url: "https://ipwho.is/" },
    { name: "3. ipinfo.io (Fallback)", url: "https://ipinfo.io/json" }
];

async function testApis() {
    console.log("🚀 Starting API Connectivity Test...\n");

    for (const api of apis) {
        try {
            const start = Date.now();
            const response = await fetch(api.url);
            const data = await response.json();
            const duration = Date.now() - start;

            if (response.ok) {
                console.log(`✅ [${api.name}] - Success (${duration}ms)`);
                // Normalizing the output to show just what we need
                const ip = data.ip || data.query; // ipwho.is uses 'ip', ip-api uses 'query'
                const country = data.country_code || data.countryCode || data.country;
                console.log(`   IP: ${ip} | Country: ${country}`);
            } else {
                console.error(`❌ [${api.name}] - Failed: HTTP ${response.status}`);
            }
        } catch (error) {
            console.error(`❌ [${api.name}] - Error: ${error.message}`);
        }
        console.log("------------------------------------------------");
    }
}

testApis();