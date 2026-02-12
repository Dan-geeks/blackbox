const admin = require("firebase-admin");
const { Client } = require("ssh2");

// --- 1. CONFIGURATION ---
const serviceAccount = {
  "type": "service_account",
  "project_id": "stkpush-cff51",
  "private_key_id": "1d8fb773f82ce7fafdfe17d116a1cb65f7107847",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCsqemurGoJdH2Z\nS5MHPY4VlUWZl2Ar379qc5MIzNlGvwrwM0Gi55vPWTH/8Cr37BU9LY/HsHhrpJSV\nPmP6QYWbXsGQAM1BD5O2jGoW9woU6GdPs4J5mi4ZO+aMbXKlE1OpZC8VGEzNSSo7\nstOu0jXLAdVzZIo6sYhejdb+zpBYm7t7WhqFMFU2draXqn+htJzcBEpmk32KRG0B\nl4z6qtMdM8zs0ty2zpPsuQ3xEmpVVw0v0e2ffTCOqz5TTsa2p4pL2SufHonDIPr1\nd+E/h3iOCVwuyj0pKaF7JrWYkWk27lyNLPGPlhmOISYwwOvGxr6hMIwuGv3AXTEo\nX6MH4CZZAgMBAAECggEAHT/+jqD2KKpjkZnQK0iV/pmGTCXs/Jm/rVqtZK8BOt8n\nzPe97YkzZ72qPvuSZ+QGWBIVGqTOTZv4sMy8NputdNvpSgocu2IWabUhTskkW9Tg\nFYwpNQz1tMAlRxJOeuEKifZnFHmEnz0/CpR5kFLbmouxu4Xjddx359669nkLUnsu\nDEjvFCMByMTtD4QpaBHA52yDs4d56gTV0DzqN4+nar8G8YvJA66zIj5grGMUO/ef\nfKCmjcwYIZG/k+i/HTnS1ETVvc0Wz5/ZeNcmkfsbcail/pkWcNlCrYib4brhkrPK\nvnTAzglr7VOKeXRBzyRhdw1gahkl19GjkJphFjYdJQKBgQDbVx1K2xgYj1Mqo/aN\nlY/23mBdEW2G2SuJsHmYRzah7HUviM8aE2i/VYl/9n3USZkSYgw4ggTNNOyRgGqc\nMUeK4llONHAPA8OLIH676vZbHGuYSLGXSg0UqEmNTbZdREdXcgV/GBMDtn+S0Yxb\nZP8UX/Vk+GCDJ2CPrh+OCSVmRQKBgQDJhadlXpCgaJx2ia5bCdnWCNwxQvlkoOeL\n/7LGlyz9BHBuU6qyJYFsjWuWyuVGsfNEyWBifgqIp7+VHzUCHhkQJQSeGdwsQHiR\njmN/ukvfVe67McE1qkTB7pFU8t1SjPw+t64l8lg586jMK6uV1+Xee82TH6vxIsLZ\nYIS48xp7BQKBgBLxZxo76czVM/2Ow5BexlwvwGrJQohO4S+3CglYvSMm5MgCLMC3\nxGgh3woqI5vd71ZjGWMX94oxc+ztBkgPCXq5KbVTWgox7QVq/QcFt9kOj0xLmurR\n/mc2UYPenk1XxEGNG2Rqk9nSPRpU9qY+Brmfv/XEbbFmCTTfeOIvcAdxAoGAVT2E\nfftO/5rgO7+nEXkMPF2JDgk/RlJNPsmMjDXb4LYk/HXFaQ82PH1hOepeqtWQidMI\nQwD/YahbAC+wE1I51btixaE4oTswBJmO+rMJbtGBZor4J8P6y3Em5iDIfyeFdt3o\n+sIUkYbAKoR6Uqp83+vMG+Q0rY2/j4Uk/rpNxCUCgYBrcmzy/Go3SMIVv0PUVrNA\nJ4e1h06/dwq1cicUv61aL0pVRASbb5b0QeUZgIvKfw6QZuiGsv4T2FNgqkxyPh9r\n2XVlrjLqeg3H7aY740yxkrAGZbDqIqyXzg20axeFQWs0eS3+d698IMKf6c0VbN9v\nmUOTCChMHJBVRdS9OUqz/A==\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-ti3dr@stkpush-cff51.iam.gserviceaccount.com",
};

const ROUTER_USER = "admin";
const ROUTER_PASS = "79a36efb54dc5aca3b81288385df68d0dbd5635fd255fe7e2d8946c789af175e";

const ROUTERS = [
  { name: "Berul", ip: "197.232.97.225" },
  { name: "Matemo", ip: "197.232.48.40" }
];

// --- 2. INITIALIZE FIREBASE ---
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://stkpush-cff51-default-rtdb.europe-west1.firebasedatabase.app",
  });
}

// --- 3. HELPER: SSH GET ACTIVE USERS ---
async function getRouterActiveUsers(routerName, ip) {
  return new Promise((resolve) => {
    const conn = new Client();
    const activeUsers = [];

    conn.on("ready", () => {
      console.log(`[SSH] Connected to ${routerName}. fetching active list...`);
      
      // COMMAND: print the list without stopping for page breaks
      conn.exec("/ip hotspot active print without-paging", (err, stream) => {
        if (err) {
          conn.end();
          console.error(`Error on ${routerName}: ${err.message}`);
          return resolve([]);
        }

        let output = "";
        stream.on("data", (data) => output += data.toString());
        
        stream.on("close", () => {
          conn.end();
          
          // --- PARSING LOGIC FOR TABLE FORMAT ---
          // Format looks like: " 0 ER6QY5  192.168.88.12..."
          // Regex breakdown:
          // ^\s* = Start of line, optional spaces
          // \d+        = The row number (e.g., 0, 1, 25)
          // \s+        = Spaces
          // ([A-Z0-9]+)= CAPTURE GROUP 1: The Username (e.g., ER6QY5)
          // \s+        = Spaces before the IP address
          
          const lines = output.split(/\r?\n/);
          const tableRegex = /^\s*\d+\s+([A-Z0-9]+)\s+/;
          
          lines.forEach(line => {
            const match = line.match(tableRegex);
            if (match && match[1]) {
              activeUsers.push(match[1]);
            }
          });
          
          console.log(`   Found ${activeUsers.length} users in output.`);
          resolve(activeUsers);
        });
      });
    });

    conn.on("error", (err) => {
      console.error(`[SSH] Connection failed to ${routerName}: ${err.message}`);
      resolve([]);
    });

    conn.connect({
      host: ip,
      port: 22,
      username: ROUTER_USER,
      password: ROUTER_PASS,
      readyTimeout: 20000,
    });
  });
}

// --- 4. MAIN AUDIT FUNCTION ---
async function runActiveAudit() {
  try {
    console.log("--- 1. LOADING DATABASE (Valid Users) ---");
    const db = admin.firestore();
    const snapshot = await db.collection("activeHotspotUsers").get();
    
    // Create a dictionary of valid users
    const validUsers = {};
    snapshot.forEach((doc) => {
      const d = doc.data();
      if (d.status === "active") {
        validUsers[d.username] = {
           expiresAt: d.expiresAt ? d.expiresAt.toDate() : null
        };
      }
    });

    console.log(`   Database contains ${Object.keys(validUsers).length} valid 'active' users.`);

    console.log("\n--- 2. CHECKING ROUTERS (Reality) ---");

    for (const router of ROUTERS) {
      console.log(`\n📍 Analysing ${router.name}...`);
      
      const usersOnRouter = await getRouterActiveUsers(router.name, router.ip);
      
      if (usersOnRouter.length === 0) {
        console.log(`   ✅ No active users found on ${router.name}.`);
        continue;
      }
      
      const safeUsers = [];
      const zombieUsers = [];

      for (const username of usersOnRouter) {
        // Ignore admin/system users
        if (username === "admin" || username === "default-trial") continue;

        const dbRecord = validUsers[username];
        
        if (!dbRecord) {
          // USER IS NOT IN DATABASE
          zombieUsers.push({ username, reason: "Missing from DB (Deleted?)" });
        } else if (dbRecord.expiresAt && dbRecord.expiresAt < new Date()) {
          // USER IS IN DB, BUT EXPIRED
          zombieUsers.push({ username, reason: `Expired at ${dbRecord.expiresAt.toLocaleTimeString()}` });
        } else {
          // USER IS VALID
          safeUsers.push(username);
        }
      }

      // PRINT RESULTS
      if (safeUsers.length > 0) {
        console.log(`   🟢 SAFE USERS (${safeUsers.length}):`);
        // Uncomment next line to see list of safe users
        // safeUsers.forEach(u => console.log(`      - ${u}`));
      }

      if (zombieUsers.length > 0) {
        console.log(`   🔴 ZOMBIE USERS (${zombieUsers.length}) - These should be kicked:`);
        zombieUsers.forEach(u => console.log(`      - ${u.username} [${u.reason}]`));
      } else {
        console.log("   ✅ All active users are valid.");
      }
    }

    console.log("\n--- AUDIT COMPLETE ---");
    process.exit(0);

  } catch (error) {
    console.error("Fatal Error:", error);
    process.exit(1);
  }
}

runActiveAudit();