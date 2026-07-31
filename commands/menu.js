const config = require("../config");

module.exports = {
    name: "menu",
    aliases: ["help", "commands"],

    async execute(sock, msg) {
        const menu = `
╭━━━━━━━━━━━━━━━━━━━━╮
┃ 🤖 *${config.botName}*
╰━━━━━━━━━━━━━━━━━━━━╯

👑 *Owner:* ${config.ownerName}
📞 *Owner Number:* ${config.ownerNumber}
⚡ *Mode:* ${config.mode.toUpperCase()}
🔰 *Prefix:* ${config.prefix}

━━━━━━━━━━━━━━━━━━━━
📚 *GENERAL*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}menu
${config.prefix}help
${config.prefix}ping
${config.prefix}alive
${config.prefix}runtime
${config.prefix}owner

━━━━━━━━━━━━━━━━━━━━
👥 *GROUP*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}kick
${config.prefix}add
${config.prefix}promote
${config.prefix}demote
${config.prefix}tagall
${config.prefix}hidetag
${config.prefix}group open
${config.prefix}group close

━━━━━━━━━━━━━━━━━━━━
🛡️ *SECURITY*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}warn
${config.prefix}warnings
${config.prefix}resetwarn
${config.prefix}antilink
${config.prefix}antispam
${config.prefix}antibot
${config.prefix}antidelete

━━━━━━━━━━━━━━━━━━━━
💰 *ECONOMY*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}balance
${config.prefix}daily
${config.prefix}shop
${config.prefix}buy
${config.prefix}profile
${config.prefix}leaderboard

━━━━━━━━━━━━━━━━━━━━
🎮 *GAMES*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}guess
${config.prefix}rps
${config.prefix}tictactoe
${config.prefix}trivia
${config.prefix}hangman

━━━━━━━━━━━━━━━━━━━━
🛠️ *TOOLS*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}calc
${config.prefix}qr
${config.prefix}tts
${config.prefix}remind
${config.prefix}poll

━━━━━━━━━━━━━━━━━━━━
🤖 *AI*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}ai
${config.prefix}ask
${config.prefix}translate
${config.prefix}summarize

━━━━━━━━━━━━━━━━━━━━
👑 *OWNER*
━━━━━━━━━━━━━━━━━━━━
${config.prefix}broadcast
${config.prefix}reload
${config.prefix}restart
${config.prefix}shutdown

━━━━━━━━━━━━━━━━━━━━
✨ Powered by *${config.botName}*
        `.trim();

        await sock.sendMessage(msg.key.remoteJid, {
            text: menu
        });
    }
};
