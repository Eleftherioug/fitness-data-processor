const fs = require('fs');
const csv = require('csv-parser');

function workoutCalculator(filePath) {
    return new Promise((resolve, reject) => {
        let totalWorkouts = 0;
        let totalMinutes = 0;

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                totalWorkouts += 1;
                totalMinutes += Number(row.minutes);
            })
            .on('end', () => {
                console.log(`Total workouts: ${totalWorkouts}`);
                console.log(`Total minutes: ${totalMinutes}`);
                resolve({ totalWorkouts, totalMinutes });
            })
            .on('error', (err) => {
                console.error("Error reading workout CSV:", err.message);
                reject(err);
            });
    });
}

module.exports = { workoutCalculator };
