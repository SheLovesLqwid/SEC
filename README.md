# Discord Security Bot

A powerful Discord security bot with anti-raid features, role/channel protection, and comprehensive whitelist system.

## Features

- **Anti-Raid Protection**
  - Anti @everyone/@here mentions
  - Anti invite link posting
  - Anti bot additions
  - Anti member kick/ban
  - Anti role creation/deletion/updates
  - Anti channel creation/deletion/updates

- **Whitelist System**
  - Per-feature whitelist management
  - Extra owner system
  - Customizable permissions

- **Auto-Recovery**
  - Automatic role recovery
  - Automatic channel recovery
  - Configurable repair options

- **Rate Limiting**
  - Configurable action limits
  - Automatic cooldown management

## Installation

1. **Install Node.js** (v16.9.0 or higher)
   - Download from: https://nodejs.org/

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure the Bot**
   - Open `config.json`
   - Fill in your bot token and other required IDs:
     ```json
     {
       "token": "YOUR_BOT_TOKEN_HERE",
       "clientID": "YOUR_CLIENT_ID_HERE",
       "Smath": "YOUR_OWNER_ID_1",
       "Parzival": "YOUR_OWNER_ID_2",
       "GuildLogs": "YOUR_GUILD_LOGS_CHANNEL_ID",
       "voiceCN": "YOUR_VOICE_CHANNEL_ID"
     }
     ```

4. **Get Your Bot Token**
   - Go to https://discord.com/developers/applications
   - Create a new application or select existing one
   - Go to "Bot" section
   - Click "Reset Token" to get your bot token
   - Copy the token to `config.json`

5. **Enable Intents**
   - In Discord Developer Portal, go to your bot
   - Navigate to "Bot" section
   - Enable these Privileged Gateway Intents:
     - ✅ PRESENCE INTENT
     - ✅ SERVER MEMBERS INTENT
     - ✅ MESSAGE CONTENT INTENT

6. **Invite Your Bot**
   - Go to OAuth2 > URL Generator
   - Select scopes: `bot`, `applications.commands`
   - Select permissions: `Administrator` (or customize as needed)
   - Copy the generated URL and invite bot to your server

## Running the Bot

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## Commands

### Management Commands

- `/anti` - Toggle anti-raid features on/off
- `/settings` - View current guild settings
- `/whitelist <user> <section> <add/remove>` - Manage whitelisted users
- `/get <section>` - View extra owners or whitelisted admins
- `/extraowner <user> <add/remove>` - Manage extra owners
- `/punishment <type>` - Set punishment type (kick/ban/quarantine)
- `/limit <section> <number>` - Set rate limits for actions
- `/securitylogs <channel>` - Set security logs channel
- `/recover <section> <on/off>` - Toggle auto-recovery features
- `/reset` - Reset all guild settings

## Database

The bot uses `quick.db` which stores data in `json.sqlite` file. This file is automatically created when you run the bot for the first time.

**Important:** 
- The `json.sqlite` file contains all your bot's data
- Back it up regularly
- Don't delete it unless you want to reset all data

## Troubleshooting

### Bot doesn't respond to commands
1. Make sure all intents are enabled in Discord Developer Portal
2. Check that the bot has proper permissions in your server
3. Verify the bot token is correct in `config.json`

### SQLite errors
1. Delete `json.sqlite` file (WARNING: This will reset all data)
2. Reinstall dependencies: `npm install`
3. Restart the bot

### Commands not showing up
1. Wait a few minutes for Discord to register commands
2. Check that `clientID` in config.json is correct
3. Try kicking and re-inviting the bot

## File Structure

```
SEC/
├── handlers/           # Command and event loaders
│   ├── command.js
│   ├── slashCommand.js
│   └── events.js
├── events/            # Event handlers
│   ├── ready.js
│   ├── guildCreate.js
│   ├── guildDelete.js
│   ├── interactionCreate.js
│   └── buttonInteraction.js
├── slashCommands/     # Slash command files
│   └── management/
│       ├── anti.js
│       ├── settings.js
│       ├── whitelist.js
│       └── get.js
├── index.js           # Main bot file
├── config.json        # Bot configuration
├── package.json       # Dependencies
└── json.sqlite        # Database (auto-generated)
```

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the Discord.js documentation: https://discord.js.org/
3. Check quick.db documentation: https://www.npmjs.com/package/quick.db

## License

MIT License - Feel free to modify and use as needed.
