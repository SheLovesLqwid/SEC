const { EmbedBuilder, Collection, PermissionsBitField } = require('discord.js');
const ms = require('ms');
const client = require('..');

const cooldown = new Collection();

client.on('interactionCreate', async interaction => {
	const slashCommand = client.slashCommands.get(interaction.commandName);
	
	// Handle autocomplete
	if (interaction.type == 4) {
		if(slashCommand && slashCommand.autocomplete) {
			const choices = [];
			await slashCommand.autocomplete(interaction, choices)
		}
		return;
	}
	
	// Only handle slash commands
	if(!interaction.isChatInputCommand()) return;

	if(!slashCommand) return client.slashCommands.delete(interaction.commandName);
	
	try {
		if(slashCommand.cooldown) {
			if(cooldown.has(`slash-${slashCommand.name}${interaction.user.id}`)) {
				let CLOWNEmbeD = new EmbedBuilder()
				.setColor('#292929')
				.setDescription(`<:Error:1059410435058708550> You are on ${ms(cooldown.get(`slash-${slashCommand.name}${interaction.user.id}`) - Date.now(), {long : true})} Cooldown`)
				return interaction.reply({ embeds: [CLOWNEmbeD], ephemeral: true })
			}
			
			if(slashCommand.userPerms || slashCommand.botPerms) {
				if(!interaction.memberPermissions.has(PermissionsBitField.resolve(slashCommand.userPerms || []))) {
					const userPerms = new EmbedBuilder()
					.setDescription(`🚫 ${interaction.user}, You don't have \`${slashCommand.userPerms}\` permissions to use this command!`)
					.setColor('#1d1900')
					return interaction.reply({ embeds: [userPerms], ephemeral: true })
				}
				if(!interaction.guild.members.cache.get(client.user.id).permissions.has(PermissionsBitField.resolve(slashCommand.botPerms || []))) {
					const botPerms = new EmbedBuilder()
					.setDescription(`🚫 ${interaction.user}, I don't have \`${slashCommand.botPerms}\` permissions to use this command!`)
					.setColor('#1d1900')
					return interaction.reply({ embeds: [botPerms], ephemeral: true })
				}
			}

			await slashCommand.run(client, interaction);
			cooldown.set(`slash-${slashCommand.name}${interaction.user.id}`, Date.now() + slashCommand.cooldown)
			setTimeout(() => {
				cooldown.delete(`slash-${slashCommand.name}${interaction.user.id}`)
			}, slashCommand.cooldown)
		} else {
			if(slashCommand.userPerms || slashCommand.botPerms) {
				if(!interaction.memberPermissions.has(PermissionsBitField.resolve(slashCommand.userPerms || []))) {
					const userPerms = new EmbedBuilder()
					.setDescription(`🚫 ${interaction.user}, You don't have \`${slashCommand.userPerms}\` permissions to use this command!`)
					.setColor('#1d1900')
					return interaction.reply({ embeds: [userPerms], ephemeral: true })
				}
				if(!interaction.guild.members.cache.get(client.user.id).permissions.has(PermissionsBitField.resolve(slashCommand.botPerms || []))) {
					const botPerms = new EmbedBuilder()
					.setDescription(`🚫 ${interaction.user}, I don't have \`${slashCommand.botPerms}\` permissions to use this command!`)
					.setColor('#1d1900')
					return interaction.reply({ embeds: [botPerms], ephemeral: true })
				}
			}
			await slashCommand.run(client, interaction);
		}
	} catch (error) {
		console.log('Error executing slash command:', error);
		const errorEmbed = new EmbedBuilder()
			.setColor('#292929')
			.setDescription('<:Error:1059410435058708550> An error occurred while executing this command!')
		
		if (interaction.replied || interaction.deferred) {
			interaction.followUp({ embeds: [errorEmbed], ephemeral: true }).catch(() => {});
		} else {
			interaction.reply({ embeds: [errorEmbed], ephemeral: true }).catch(() => {});
		}
	}
});
