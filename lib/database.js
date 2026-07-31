const fs = require("fs");
const path = require("path");

class Database {
    constructor(fileName) {
        this.file = path.join(__dirname, "..", "database", fileName);

        // Create database folder if it doesn't exist
        const dir = path.dirname(this.file);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // Create file if it doesn't exist
        if (!fs.existsSync(this.file)) {
            fs.writeFileSync(this.file, JSON.stringify({}, null, 2));
        }
    }

    read() {
        try {
            const data = fs.readFileSync(this.file, "utf8");
            return JSON.parse(data || "{}");
        } catch (err) {
            console.error(`Database read error (${this.file}):`, err);
            return {};
        }
    }

    write(data) {
        try {
            fs.writeFileSync(
                this.file,
                JSON.stringify(data, null, 2),
                "utf8"
            );
            return true;
        } catch (err) {
            console.error(`Database write error (${this.file}):`, err);
            return false;
        }
    }

    get(key) {
        const data = this.read();
        return data[key];
    }

    set(key, value) {
        const data = this.read();
        data[key] = value;
        return this.write(data);
    }

    delete(key) {
        const data = this.read();
        delete data[key];
        return this.write(data);
    }

    has(key) {
        const data = this.read();
        return Object.prototype.hasOwnProperty.call(data, key);
    }

    keys() {
        return Object.keys(this.read());
    }

    values() {
        return Object.values(this.read());
    }

    entries() {
        return Object.entries(this.read());
    }

    clear() {
        return this.write({});
    }
}

module.exports = Database;
