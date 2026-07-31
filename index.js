/*════════════════════════════
 *  💎  Ruto AI LOADER by lord zakayo Inc.
 *════════════════════════════
 *  🤖  Bot Name    : Rex THE DOG AI
 *  👑  Owner       : ZAKAYO tech.
 *  💎  Version     : Premium Edition
 *  ⚡  Loader      : Enhanced Boot System
 ══════════════════════════
 */

import { spawn } from "child_process";
import path from "path";
import os from "os";
import chalk from "chalk";
import gradient from "gradient-string";
import figlet from "figlet";
import { fileURLToPath } from "url";

// __dirname versi ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// File utama bot
const file = "main.js";

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function bootAnimation() {
    console.clear();

    // 🔥 Header
    console.log(chalk.hex("#FF0000")("╔═════════════════════════════════╗"));
    console.log(chalk.hex("#FF0000")("║") + chalk.bold.white("    REX THE DOG AI LOADER      ") + chalk.hex("#FF0000")("║"));
    console.log(chalk.hex("#FF0000")("╚══════════════════════════════════╝\n"));

    // 🚀 Start
    console.log(chalk.cyanBright("🚀 Booting REX THE DOG AI System...\n"));
    await sleep(800);

    // 🎨 ASCII
    console.log(
        gradient.instagram(
            figlet.textSync("ZAKAYO", { font: "ANSI Shadow" })
        )
    );

    // 💎 Subtitle
    console.log(chalk.hex("#FFD700")("\n═════════════════════════════════"));
    console.log(chalk.bold.white("        REX THE DOG AI • Premium Edition"));
    console.log(chalk.hex("#FF69B4")("        👑 Powered by LORD ZAKAYO INC."));
    console.log(chalk
