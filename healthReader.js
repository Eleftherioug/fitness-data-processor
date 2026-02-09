const fs = require('fs').promises;

async function healthMetricsCounter(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        const jsonData = JSON.parse(data);
        console.log(`Total health entries: ${jsonData.length}`);
        return jsonData.length;
    } catch (err) {
        console.error("Error reading health data:", err.message);
        return 0;
    }
}

module.exports = { healthMetricsCounter };
// Test run
healthMetricsCounter('./data/health-metrics.json');

