const { EmbedBuilder } = require('discord.js');
const client = require('..');

client.on('interactionCreate', async interaction => {
	if (!interaction.isButton()) return;

	try {
		// Handle button interactions here
		// You can add custom button handlers based on customId
		
		if (interaction.customId.startsWith('verify_')) {
			// Example: Handle verification buttons
			const userId = interaction.customId.split('_')[1];
			
			if (interaction.user.id !== userId) {
				return interaction.reply({ 
					content: 'This button is not for you!', 
					ephemeral: true 
				});
			}
			
			// Add verification logic here
			await interaction.reply({ 
				content: 'Verification processed!', 
				ephemeral: true 
			});
		}
		
	} catch (error) {
		console.log('Error handling button interaction:', error);
		const errorEmbed = new EmbedBuilder()
			.setColor('#292929')
			.setDescription('<:Error:1059410435058708550> An error occurred while processing this button!')
		
		if (interaction.replied || interaction.deferred) {
			interaction.followUp({ embeds: [errorEmbed], ephemeral: true }).catch(() => {});
		} else {
			interaction.reply({ embeds: [errorEmbed], ephemeral: true }).catch(() => {});
		}
	}
});
