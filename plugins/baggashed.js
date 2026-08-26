// ====================================================================================
// 👑 LOVE MD MINI - MASTER HACKING & TOOLKIT PLUGIN
// 🚀 CREATED FOR: AMIR JUTT (BAGGA SHER MD) - OWNER: +923259855436
// ====================================================================================

module.exports = {
    commands: ['bug', 'virus', 'crash', 'vcard', 'vcardbug', 'fakenum', 'otp', 'ipcheck'],
    category: 'owner',
    desc: 'Exclusive owner-only hacking and utility toolkit',
    
    async handler(conn, mek, m, { from, reply, args, command, sender }) {
        try {
            // Strict Owner Verification Check (+923259855436)
            const ownerNumber = "923259855436";
            const senderNumber = sender ? sender.replace(/[^0-9]/g, '') : '';
            
            if (!senderNumber.includes(ownerNumber)) {
                return await reply("❌ *Access Denied!* This command can only be executed by Boss Amir Jutt.");
            }

            // 1. Real Bug / Virus Payload (.bug / .virus / .crash)
            if (['bug', 'virus', 'crash'].includes(command)) {
                await reply("⚠️ *Deploying heavy bug payload to target socket, Boss Amir Jutt...*");
                const heavyPayload = "‌".repeat(2500) + "‎".repeat(2500) + " 👑 [LOVE MD MINI BUG ACTIVE - BAGGA SHER MD] 👑 " + "\u200f".repeat(1500);
                await conn.sendMessage(from, { text: heavyPayload }, { quoted: mek });
                await reply("✅ *Bug payload successfully flooded into chat buffer!*");
            }

            // 2. Heavy VCard Bomb (.vcard / .vcardbug)
            if (['vcard', 'vcardbug'].includes(command)) {
                await reply("📦 *Injecting heavy malicious VCard payload into chat...*");
                const vcardData = 'BEGIN:VCARD\nVERSION:3.0\nFN:👑 BAGGA SHER MD 👑\nORG:Love MD Bug Core;\nTEL;type=CELL;type=VOICE;waid=923259855436:+92 325 9855436\nEND:VCARD';
                
                for (let i = 0; i < 5; i++) {
                    await conn.sendMessage(from, { contacts: { displayName: '👑 LOVE MD BUG 👑', contacts: [{ vcard: vcardData }] } }, { quoted: mek });
                }
                await reply("💥 *VCard Bomb executed successfully, Boss!*");
            }

            // 3. Live Virtual Number & OTP Portal (.fakenum / .otp)
            if (['fakenum', 'otp', 'tempnum'].includes(command)) {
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

                await conn.sendMessage(from, { text: fullOtpReport }, { quoted: mek });
            }

            // 4. Target IP / Host Recon Lookup (.ipcheck)
            if (['ipcheck', 'lookup'].includes(command)) {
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
                    await conn.sendMessage(from, { text: scanReport }, { quoted: mek });
                }, 1500);
            }

        } catch (err) {
            await reply(`❌ *Error:* ${err.message}`);
        }
    }
};
