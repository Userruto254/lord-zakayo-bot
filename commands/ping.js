const config = require("../config");

module.exports = {
    name: "ping",
    aliases: ["speed", "latency"],

    async execute(sock, msg) {
        const start = Date.now();

        const sent = await sock.sendMessage(msg.key.remoteJid, {
            text: "🏓 Pinging..."
        });

        const latency = Date.now() - start;

        await sock.sendMessage(
            msg.key.remoteJid,
            {
                text: `╭━━━〔 🏓 PONG 〕━━━╮

🤖 Bot: ${config.botName}
⚡ Speed: ${latency} ms
🟢 Status: Online

╰━━━━━━━━━━━━━━━━━━╯`
            },
            {
                quoted: sent
            }
        );
    }
};
