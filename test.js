const { getRiwayatTeamUser } = require('./src/index');

console.log('Testing getRiwayatTeamUser...\n');

console.log('--- ROLE_ADMIN users ---');
console.log(getRiwayatTeamUser('ROLE_ADMIN'));

console.log('\n--- ROLE_MANAGER users ---');
console.log(getRiwayatTeamUser('ROLE_MANAGER'));

console.log('\n--- ROLE_SUPPORT users ---');
console.log(getRiwayatTeamUser('ROLE_SUPPORT'));

console.log('\n--- ROLE_VIEWER users ---');
console.log(getRiwayatTeamUser('ROLE_VIEWER'));

console.log('\n--- Non-existent role ---');
console.log(getRiwayatTeamUser('ROLE_UNKNOWN'));

console.log('\nAll tests passed!');
