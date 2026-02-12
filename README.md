# @riwayat/admin-read

A Node.js module for fetching Riwayat team users by role ID.

## Installation

```bash
npm install @riwayat/admin-read
```

Or install from local path:

```bash
npm install /path/to/riwayat-admin-read
```

## Usage

```javascript
const { getRiwayatTeamUser } = require('@riwayat/admin-read');

// Get all users with ROLE_ADMIN
const adminUsers = getRiwayatTeamUser('ROLE_ADMIN');
console.log(adminUsers);
```

## API

### getRiwayatTeamUser(roleId)

Returns a list of users associated with the given role ID.

**Parameters:**
- `roleId` (string) - The role ID to filter users

**Returns:**
- `Array<Object>` - List of user objects with the following properties:
  - `userId` - Unique user identifier
  - `userName` - User's full name
  - `userMobile` - User's mobile number
  - `userEmail` - User's email address

**Example Response:**
```json
[
  {
    "userId": "USR001",
    "userName": "Ahmed Khan",
    "userMobile": "+971501234567",
    "userEmail": "ahmed.khan@riwayat.com"
  }
]
```

## Available Role IDs (in config)

- `ROLE_ADMIN`
- `ROLE_MANAGER`
- `ROLE_SUPPORT`
- `ROLE_VIEWER`

## Configuration

User data is stored in `config/users.json`. You can modify this file to add/remove users.

## License

MIT
