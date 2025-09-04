const https = require('https');

const API_URL = 'https://sfs-blogs-git-main-mohits-projects-ba813502.vercel.app';

function testEndpoint(path, description) {
    return new Promise((resolve, reject) => {
        const url = `${API_URL}${path}`;
        console.log(`\n🧪 Testing: ${description}`);
        console.log(`📡 URL: ${url}`);
        
        https.get(url, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                console.log(`📊 Status: ${res.statusCode}`);
                
                if (res.statusCode === 200) {
                    try {
                        const jsonData = JSON.parse(data);
                        if (path === '/blogs') {
                            console.log(`✅ Found ${jsonData.length} blogs`);
                            if (jsonData.length > 0) {
                                console.log(`📝 First blog: "${jsonData[0].title}"`);
                            }
                        } else {
                            console.log(`✅ Response: ${JSON.stringify(jsonData, null, 2)}`);
                        }
                    } catch (e) {
                        console.log(`✅ Response received (${data.length} characters)`);
                    }
                } else {
                    console.log(`❌ Error: ${res.statusCode}`);
                    if (data.includes('Authentication Required')) {
                        console.log('🔒 Authentication protection is still enabled');
                    }
                }
                resolve();
            });
        }).on('error', (err) => {
            console.log(`❌ Network error: ${err.message}`);
            resolve();
        });
    });
}

async function runTests() {
    console.log('🚀 Testing Production API...');
    
    await testEndpoint('/', 'Health Check');
    await testEndpoint('/blogs', 'Get All Blogs');
    
    console.log('\n🎯 Test Summary:');
    console.log('If you see authentication errors, disable deployment protection in Vercel settings.');
    console.log('If you see 0 blogs, the database might be empty or environment variables not set.');
}

runTests();