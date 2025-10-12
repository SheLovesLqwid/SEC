const chalk = require('chalk')
const fs = require('fs');
var AsciiTable = require('ascii-table')
var table = new AsciiTable()
table.setHeading('Commands', 'Stats').setBorder('|', '=', "0", "0")

module.exports = (client) => {
	try {
		if (!fs.existsSync('./commands/')) {
			console.log(chalk.yellow('Commands directory not found, skipping command loading'));
			return;
		}
		
		fs.readdirSync('./commands/').forEach(dir => {
			const files = fs.readdirSync(`./commands/${dir}/`).filter(file => file.endsWith('.js'));
			if(!files || files.length <= 0) {
				console.log(chalk.red(`Commands - 0 in ${dir}`))
			} else {
				files.forEach((file) => {
					try {
						let command = require(`../commands/${dir}/${file}`)
						if(command) {
							client.commands.set(command.name, command)
							if(command.aliases && Array.isArray(command.aliases)) {
								command.aliases.forEach(alias => {
									client.aliases.set(alias, command.name)
								})
							}
							table.addRow(command.name, '✅')
						} else {
							table.addRow(file, '⛔')
						}
					} catch (error) {
						console.log(chalk.red(`Error loading command ${file}:`, error.message))
						table.addRow(file, '⛔')
					}
				});
			}
		});
		console.log(chalk.blue(table.toString()))
	} catch (error) {
		console.log(chalk.red('Error loading commands:', error.message));
	}
};
