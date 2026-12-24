const { Client } = require("pg");

// The test suite truncates tables (including users) before every test, so it
// must never run against a development or production database.
module.exports = function assertTestDatabase(connectionString) {
    // Let pg resolve the name, so this checks the database it will really use.
    const { database } = new Client({ connectionString });

    if (!database || !database.endsWith("_test")) {
        throw new Error(
            `[tests] Refusing to run against database "${database}": the tests delete its data. ` +
            'Point DATABASE_URL to a database whose name ends with "_test", or run "npm run test:docker".'
        );
    }
};
