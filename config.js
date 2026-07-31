require("dotenv").config();

module.exports = {
  // Bot Information
  botName: process.env.BOT_NAME || "Lord Zakayo",
  ownerName: process.env.OWNER_NAME || "Lord Zakayo",
  ownerNumber: process.env.OWNER_NUMBER || "254712088589",

  // Command Prefix
  prefix: process.env.PREFIX || ".",

  // AI Keys
  geminiApiKey: process.env.GEMINI_API_KEY || "",
  openaiApiKey: process.env.OPENAI_API_KEY || "",

  // Session
  sessionFolder: "./session",

  // Bot Settings
  mode: "public", // public | private
  autoRead: true,
  autoTyping: true,
  autoRecording: false,
  autoReact: false,

  // Group Features
  welcome: true,
  goodbye: true,
  antiLink: false,
  antiSpam: true,
  antiDelete: true,

  // Economy
  startingCoins: 500,
  dailyReward: 1000,
  xpPerMessage: 5,

  // Sticker Metadata
  stickerPack: "Lord Zakayo",
  stickerAuthor: "Lord Zakayo",

  // Limits
  maxWarnings: 3,
  maxMessageLength: 4000,

  // Database Files
  database: {
    users: "./database/users.json",
    groups: "./database/groups.json",
    economy: "./database/economy.json",
    levels: "./database/levels.json",
    settings: "./database/settings.json",
    warnings: "./database/warnings.json",
    security: "./database/security.json",
    games: "./database/games.json"
  }
};
