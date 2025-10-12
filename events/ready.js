const { ActivityType } = require('discord.js');
const chalk = require('chalk');
const client = require('..');
const db = require('quick.db')

client.on('ready', () => {
	console.log(chalk.red(`Successfully Loading Project Event`))
	console.log(chalk.green(`Logged in as ${client.user.tag}`))
	console.log(chalk.blue(`Serving ${client.guilds.cache.size} guilds`))

	setInterval(() => {
		client.user.setActivity(`Join ${client.guilds.cache.size} Guilds | /guide`, { type: ActivityType.Competing })
		client.user.setPresence({ status: 'dnd' })

		// Voice channel connection (optional - only if configured)
		const config = require('../config.json');
		if (config.voiceCN && config.voiceCN !== 'YOUR_VOICE_CHANNEL_ID') {
			client.channels.fetch(config.voiceCN).then(channel => {
				if (channel) {
					let VoiceConnection = require('@discordjs/voice').joinVoiceChannel({
						channelId: channel.id,
						guildId: channel.guild.id,
						adapterCreator: channel.guild.voiceAdapterCreator,
					})
				}
			}).catch(err => {
				console.log(chalk.yellow('Could not join voice channel:', err.message));
			});
		}
	}, 20000)
	
	// Clean up old limit data every 10 minutes
	setInterval(() => {
		try {
			db.all().forEach(Datas => {
				if(Datas.ID.startsWith('limitnum_')){
					db.delete(Datas.ID)
				}
			})
		} catch (error) {
			console.log(chalk.red('Error cleaning database:', error.message));
		}
	}, 600000)
});
