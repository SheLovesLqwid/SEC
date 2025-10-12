const { EmbedBuilder, ApplicationCommandType, ApplicationCommandOptionType, ChannelType } = require('discord.js')
const db = require('quick.db')
const CFG = require('../../config.json')

module.exports = {
	name: 'whitelist',
	description: 'whitelist user',
	type: ApplicationCommandType.ChatInput,
		options: [
            {
		    	name: 'user',
		    	description: 'Mention User',
		    	type: ApplicationCommandOptionType.User,
		    	required: true,
		    }, {
		    	name: 'section',
		    	description: 'select section',
		    	type: ApplicationCommandOptionType.String,
		    	required: true,
		    	choices: [
					{ name: '@everyone/@here', value: 'everyonehere' },
					{ name: 'GuildUpdate', value: 'guildupdate' },
					{ name: 'InviteLink', value: 'invitelink' },
					{ name: 'AddBot', value: 'addbot' },
					{ name: 'KickMember', value: 'kickmember' },
					{ name: 'BanMember', value: 'banmember' },
					{ name: 'CreateRole', value: 'createrole' },
					{ name: 'DeleteRole', value: 'deleterole' },
					{ name: 'UpdateRole', value: 'updaterole' },
					{ name: 'CreateChannel', value: 'createchannel' },
					{ name: 'DeleteChannel', value: 'deletechannel' },
					{ name: 'UpdateChannel', value: 'updatechannel' },
		    	]
		    }, {
		    	name: 'model',
		    	description: 'ADD/REMOVE',
		    	type: ApplicationCommandOptionType.String,
		    	required: true,
		    	choices: [
		    		{ name: 'ADD', value: 'ad' },
		    		{ name: 'REMOVE', value: 're' },
		    	]
		    }	
		],

	run: async (client, interaction) => {
        let Whuser = interaction.options.getUser('user')
        var section = interaction.options.get('section').value
        var model = interaction.options.get('model').value
        var ExtraOwners = await db.get(`guild_extras_${interaction.guild.id}`)

        if(interaction.channel.type == ChannelType.GuildText){
    		if(
                interaction.user.id == interaction.guild.ownerId ||
                interaction.user.id == CFG.Smath ||
                interaction.user.id == CFG.Parzival ||
                ExtraOwners && ExtraOwners.find(a => a.user == interaction.user.id)
            ){

                let WhEmbed = new EmbedBuilder()

                // Helper function to handle whitelist operations
                const handleWhitelist = async (dbKey, displayName) => {
                    let GetData = await db.get(dbKey)
                    
                    if(model == 'ad'){
                        if (GetData && GetData.find(find => find.user == Whuser.id)) {
                            WhEmbed.setColor('#656565')
                            WhEmbed.setDescription(`<:Failed:1059410444634312714> ${Whuser} is already in ${displayName} whitelist`)
                            return interaction.reply({ embeds: [WhEmbed], ephemeral: true })
                        }

                        let whitelistadded = { user: Whuser.id }
                        db.push(dbKey, whitelistadded)
                        WhEmbed.setColor('#adadad')
                        WhEmbed.setDescription(`<:Done:1059410425013350440> ${Whuser} was added to ${displayName} whitelist`)
                    } else if(model == 're'){
                        if (GetData && GetData.find(x => x.user === Whuser.id)) {
                            let data = GetData.find(x => x.user === Whuser.id)
                            let value = GetData.indexOf(data)
                            delete GetData[value]
                            let whitelistremove = GetData.filter(filt => { return filt != null && filt != '' })
                            db.set(dbKey, whitelistremove)
                            WhEmbed.setColor('#adadad')
                            WhEmbed.setDescription(`<:Done:1059410425013350440> ${Whuser} was removed from ${displayName} whitelist`)
                        } else {
                            WhEmbed.setColor('#656565')
                            WhEmbed.setDescription(`<:Failed:1059410444634312714> ${Whuser} is not on the ${displayName} whitelist`)
                        }
                    }
                }

                // Process based on section
                switch(section) {
                    case 'everyonehere':
                        await handleWhitelist(`guild_everyonehere_whitelist_${interaction.guild.id}`, '@everyone/@here')
                        break;
                    case 'guildupdate':
                        await handleWhitelist(`guild_guildupdate_whitelist_${interaction.guild.id}`, 'GuildUpdate')
                        break;
                    case 'invitelink':
                        await handleWhitelist(`guild_invitelink_whitelist_${interaction.guild.id}`, 'InviteLink')
                        break;
                    case 'addbot':
                        await handleWhitelist(`guild_addbot_whitelist_${interaction.guild.id}`, 'AddBot')
                        break;
                    case 'kickmember':
                        await handleWhitelist(`guild_kickmember_whitelist_${interaction.guild.id}`, 'KickMember')
                        break;
                    case 'banmember':
                        await handleWhitelist(`guild_banmember_whitelist_${interaction.guild.id}`, 'BanMember')
                        break;
                    case 'createrole':
                        await handleWhitelist(`guild_createrole_whitelist_${interaction.guild.id}`, 'CreateRole')
                        break;
                    case 'deleterole':
                        await handleWhitelist(`guild_deleterole_whitelist_${interaction.guild.id}`, 'DeleteRole')
                        break;
                    case 'updaterole':
                        await handleWhitelist(`guild_updaterole_whitelist_${interaction.guild.id}`, 'UpdateRole')
                        break;
                    case 'createchannel':
                        await handleWhitelist(`guild_createchannel_whitelist_${interaction.guild.id}`, 'CreateChannel')
                        break;
                    case 'deletechannel':
                        await handleWhitelist(`guild_deletechannel_whitelist_${interaction.guild.id}`, 'DeleteChannel')
                        break;
                    case 'updatechannel':
                        await handleWhitelist(`guild_updatechannel_whitelist_${interaction.guild.id}`, 'UpdateChannel')
                        break;
                }

                if (!interaction.replied) {
                    interaction.reply({ embeds: [WhEmbed] })
                }

    		} else {
    			let ErrEm = new EmbedBuilder()
    			.setColor('#292929')
    			.setDescription('<:Error:1059410435058708550> Just **Owner** And **ExtraOwner** Can use This Command*!*')

    			interaction.reply({ embeds: [ErrEm], ephemeral: true })
    		}
        } else {
            let CHEmbeD = new EmbedBuilder()
            .setColor('#292929')
            .setDescription('<:Error:1059410435058708550> Please use This Command in a Channel With Type **Text**')
            interaction.reply({ embeds: [CHEmbeD], ephemeral: true })
        }
	}
};
