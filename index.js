const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.on('ready', () => {
  console.log(`Logat ca ${client.user.tag}!`);
});
client.login(process.env.DISCORD_TOKEN);
index.js