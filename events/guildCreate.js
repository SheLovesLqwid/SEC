const client = require('..')
const { EmbedBuilder } = require('discord.js')

client.on('guildCreate', async server => {
    // Check if server has minimum members
    if(server.memberCount < 40) {
        return server.leave().then(() => { 
            let LEmbeD = new EmbedBuilder()
            .setColor('#656565')
            .setAuthor({ name: server.name, iconURL: server.iconURL() })
            .setDescription("<:Failed:1059410444634312714> Your server has less than 40 members, that's why I left your server")
            
            // Try to send message to owner
            client.users.fetch(server.ownerId).then(owner => {
                owner.send({ embeds: [LEmbeD] }).catch(err => {
                    console.log('Could not send message to server owner:', err.message);
                });
            }).catch(err => {
                console.log('Could not fetch server owner:', err.message);
            });
        }).catch(err => {
            console.log('Error leaving server:', err.message);
        });
    }

    // Send join notification
    let JEmbeD = new EmbedBuilder()
    .setColor('#adadad')
    .setAuthor({ name: server.name, iconURL: server.iconURL() })
    .setTitle('<:BotAdd:1059061527405133904> Guild Join')
    .setDescription(`
GuildName: ${server.name} 
GuildID: ${server.id} 
GuildOwner: <@${server.ownerId}> (${server.ownerId})
GuildMembers: ${server.memberCount} 

ClientGuilds: ${client.guilds.cache.size}`)

    const config = require('../config.json');
    if (config.GuildLogs && config.GuildLogs !== 'YOUR_GUILD_LOGS_CHANNEL_ID') {
        client.channels.cache.get(config.GuildLogs)?.send({ embeds: [JEmbeD] }).catch(err => {
            console.log('Could not send guild join log:', err.message);
        });
    }
})
