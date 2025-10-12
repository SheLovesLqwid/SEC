const client = require('..')
const { EmbedBuilder } = require('discord.js')

client.on('guildDelete', async server => {
    let LEmbeD = new EmbedBuilder()
    .setColor('#656565')
    .setAuthor({ name: server.name, iconURL: server.iconURL() })
    .setTitle('<:DeleteRole:1059061294935834626> Guild Leave')
    .setDescription(`
GuildName: ${server.name} 
GuildID: ${server.id} 
GuildOwner: <@${server.ownerId}> (${server.ownerId})
GuildMembers: ${server.memberCount} 

ClientGuilds: ${client.guilds.cache.size}`)

    const config = require('../config.json');
    if (config.GuildLogs && config.GuildLogs !== 'YOUR_GUILD_LOGS_CHANNEL_ID') {
        client.channels.cache.get(config.GuildLogs)?.send({ embeds: [LEmbeD] }).catch(err => {
            console.log('Could not send guild leave log:', err.message);
        });
    }
})
