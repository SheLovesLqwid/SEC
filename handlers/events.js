const fs = require('fs');
const chalk = require('chalk');

module.exports = (client) => {
	try {
		if (!fs.existsSync('./events/')) {
			console.log(chalk.yellow('Events directory not found, creating it...'));
			fs.mkdirSync('./events/', { recursive: true });
		}

		const eventFiles = fs.readdirSync('./events/').filter(file => file.endsWith('.js'));
		
		if (eventFiles.length === 0) {
			console.log(chalk.yellow('No event files found'));
			return;
		}

		for (const file of eventFiles) {
			try {
				require(`../events/${file}`);
				console.log(chalk.green(`✅ Loaded event: ${file}`));
			} catch (error) {
				console.log(chalk.red(`⛔ Error loading event ${file}:`, error.message));
			}
		}
	} catch (error) {
		console.log(chalk.red('Error loading events:', error.message));
	}
};
