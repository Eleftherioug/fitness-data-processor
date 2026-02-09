const { workoutCalculator } = require('./workoutReader');

test('reads valid CSV workout file', async () => {
    const data = await workoutCalculator('./data/workouts.csv');
    expect(data.totalWorkouts).toBeGreaterThan(0);
    expect(data.totalMinutes).toBeGreaterThan(0);
});

test('handles missing CSV file', async () => {
    await expect(workoutCalculator('./data/missing.csv')).rejects.toThrow();
});
