const fs = require("fs");
const path = require("path");

class CommandLoader {
    constructor(commandsPath = path.join(__dirname, "..", "commands")) {
        this.commandsPath = commandsPath;
        this.commands = new Map();
    }

    load() {
        this.commands.clear();

        if (!fs.existsSync(this.commandsPath)) {
            fs.mkdirSync(this.commandsPath, { recursive: true });
            console.log("📂 Created commands folder.");
            return this.commands;
        }

        const files = fs
            .readdirSync(this.commandsPath)
            .filter(file => file.endsWith(".js"));

        for (const file of files) {
            try {
                const filePath = path.join(this.commandsPath, file);

                // Clear require cache for reload support
                delete require.cache[require.resolve(filePath)];

                const command = require(filePath);

                if (!command.name || typeof command.execute !== "function") {
                    console.warn(`⚠️ Skipping invalid command: ${file}`);
                    continue;
                }

                this.commands.set(command.name.toLowerCase(), command);

                console.log(`✅ Loaded command: ${command.name}`);

            } catch (err) {
                console.error(`❌ Failed to load ${file}:`, err);
            }
        }

        console.log(`🚀 Loaded ${this.commands.size} command(s).`);

        return this.commands;
    }

    reload() {
        return this.load();
    }

    get(name) {
        return this.commands.get(name.toLowerCase());
    }

    has(name) {
        return this.commands.has(name.toLowerCase());
    }

    all() {
        return this.commands;
    }

    list() {
        return [...this.commands.keys()];
    }
}

module.exports = new CommandLoader();
