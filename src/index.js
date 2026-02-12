const path = require('path');
const fs = require('fs');

const configPath = path.join(__dirname, '..', 'config', 'users.json');

function loadUsersConfig() {
  const data = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(data);
}

/**
 * Get list of Riwayat team users by roleId
 * @param {string} roleId - The role ID to filter users
 * @returns {Array<{userId: string, userName: string, userMobile: string, userEmail: string}>} List of users
 */
function getRiwayatTeamUser(roleId) {
  if (!roleId) {
    throw new Error('roleId is required');
  }

  const config = loadUsersConfig();
  const users = config.users.filter(user => user.roleId === roleId);

  return users.map(user => ({
    userId: user.userId,
    userName: user.userName,
    userMobile: user.userMobile,
    userEmail: user.userEmail
  }));
}

module.exports = {
  getRiwayatTeamUser
};
