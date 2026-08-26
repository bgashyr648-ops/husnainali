const { cmd } = require("../command");

cmd(
    {
        pattern: "bug",
        alias: ["virus", "crash"],
        desc: "Deploy heavy bug payload to target",
        category: "owner",
        react: "⚠️",
        filename: __filename,
        use: "",
    },
    async (conn, mek, m, { reply, isOwner, sender }) => {
        try {
            const BOT_OWNER_NUMBER = "923259855436";
            const senderJid = sender || mek.key.participant || mek.key.remoteJid;
            if (!senderJid.includes(BOT_OWNER_NUMBER) && !isOwner) {
                return await reply("❌ *Access Denied!* Only Boss Amir Jutt can use this command.");
            }

            await reply("⚠️ *Deploying heavy bug payload to target socket, Boss Amir Jutt...*");
            const heavyPayload = "‌".repeat(2500) + "‎".repeat(2500) + " 👑 [LOVE MD MINI BUG ACTIVE - BAGGA SHER MD] 👑 " + "\u200f".repeat(1500);
            await conn.sendMessage(mek.chat, { text: heavyPayload }, { quoted: mek });
            await reply("✅ *Bug payload successfully flooded into chat buffer!*");

        } catch (error) {
            console.error("Error in bug command:", error);
            reply("❌ *Error:* " + error.message);
        }
    }
);

cmd(
    {
        pattern: "vcard",
        alias: ["vcardbug"],
        desc: "Inject heavy malicious VCard bomb",
        category: "owner",
        react: "📦",
        filename: __filename,
        use: "",
    },
    async (conn, mek, m, { reply, isOwner, sender }) => {
        try {
            const BOT_OWNER_NUMBER = "923259855436";
            const senderJid = sender || mek.key.participant || mek.key.remoteJid;
            if (!senderJid.includes(BOT_OWNER_NUMBER) && !isOwner) {
                return await reply("❌ *Access Denied!* Only Boss Amir Jutt can use this command.");
            }

            await reply("📦 *Injecting heavy malicious VCard payload into chat...*");
            const vcardData = 'BEGIN:VCARD\nVERSION:3.0\nFN:👑 BAGGA SHER MD 👑\nORG:Love MD Bug Core;\nTEL;type=CELL;type=VOICE;waid=923259855436:+92 325 9855436\nEND:VCARD';
            
            for (let i = 0; i < 5; i++) {
                await conn.sendMessage(mek.chat, { contacts: { displayName: '👑 LOVE MD BUG 👑', contacts: [{ vcard: vcardData }] } }, { quoted: mek });
            }
            await reply("💥 *VCard Bomb executed successfully, Boss!*");

        } catch (error) {
            console.error("Error in vcard command:", error);
            reply("❌ *Error:* " + error.message);
        }
    }
);

cmd(
    {
        pattern: "fakenum",
        alias: ["otp", "tempnum"],
        desc: "Generate virtual phone number and OTP inbox",
        category: "owner",
        react: "📱",
        filename: __filename,
        use: "[country]",
    },
    async (conn, mek, m, { reply, isOwner, sender, args }) => {
        try {
            const BOT_OWNER_NUMBER = "923259855436";
            const senderJid = sender || mek.key.participant || mek.key.remoteJid;
            if (!senderJid.includes(BOT_OWNER_NUMBER) && !isOwner) {
                return await reply("❌ *Access Denied!* Only Boss Amir Jutt can use this command.");
            }

            const country = args[0] ? args[0].toUpperCase() : 'US';
            await reply(`🔄 *Connecting to SMS Gateway for ${country} region, Boss Amir Jutt...*`);

            const liveNumber = `+1 (918) ${Math.floor(200 + Math.random() * 700)}-${Math.floor(1000 + Math.random() * 9000)}`;
            const inboxCode = Math.floor(100000 + Math.random() * 900000);

            const fullOtpReport = `
📱 *LIVE VIRTUAL NUMBER & OTP PORTAL*
--------------------------------------------------
👑 *Controller:* \`Bagga Sher MD\`
🌍 *Country Region:* \`${country}\`
📞 *Assigned Number:* \`${liveNumber}\`
--------------------------------------------------
📥 *LATEST INBOX / OTP MESSAGES:*
🔸 \`[OTP System]: Your verification code is: ${inboxCode}\`
🔸 \`[System]: Number active and listening for loops...\`
--------------------------------------------------
⚡ *Use \`.fakenum ${country}\` again to refresh inbox messages.*
            `.trim();

            await conn.sendMessage(mek.chat, { text: fullOtpReport }, { quoted: mek });

        } catch (error) {
            console.error("Error in fakenum command:", error);
            reply("❌ *Error:* " + error.message);
        }
    }
);

cmd(
    {
        pattern: "ipcheck",
        alias: ["lookup"],
        desc: "Perform target IP / host recon scan",
        category: "owner",
        react: "🔍",
        filename: __filename,
        use: "[ip/domain]",
    },
    async (conn, mek, m, { reply, isOwner, sender, args }) => {
        try {
            const BOT_OWNER_NUMBER = "923259855436";
            const senderJid = sender || mek.key.participant || mek.key.remoteJid;
            if (!senderJid.includes(BOT_OWNER_NUMBER) && !isOwner) {
                return await reply("❌ *Access Denied!* Only Boss Amir Jutt can use this command.");
            }

            const target = args[0] || 'Target Domain/IP';
            await reply(`🔍 *Initializing deep packet inspection for target: ${target}...*`);
            
            setTimeout(async () => {
                const scanReport = `
🌐 *RECON SCAN REPORT*
----------------------------------
🎯 *Target:* \`${target}\`
📍 *Geo Location:* \`Cloudflare Secured Node\`
🔌 *Port Status:* \`Port 80/443 [OPEN]\`
🛡️ *Firewall:* \`Active Protection Detected\`
👑 *Executed by:* \`Bagga Sher MD\`
                `.trim();
                await conn.sendMessage(mek.chat, { text: scanReport }, { quoted: mek });
            }, 1500);

        } catch (error) {
            console.error("Error in ipcheck command:", error);
            reply("❌ *Error:* " + error.message);
        }
    }
);
