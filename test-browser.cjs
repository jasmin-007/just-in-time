const puppeteer = require('puppeteer-core');

(async () => {
    const browser = await puppeteer.launch({
        executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        headless: "new"
    });
    const page = await browser.newPage();
    
    // Capture and log console messages
    page.on('console', msg => {
        console.log(`[Browser Console] ${msg.type().toUpperCase()}: ${msg.text()}`);
    });
    
    // Capture page errors
    page.on('pageerror', error => {
        console.log(`[Browser Error]: ${error.message}`);
    });

    console.log('Navigating to http://localhost:5173 ...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });
    
    console.log('Wait a second for react to mount...');
    await new Promise(r => setTimeout(r, 2000));
    
    await browser.close();
    console.log('Done.');
})();
