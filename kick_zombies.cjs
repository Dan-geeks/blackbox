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

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://stkpush-cff51-default-rtdb.europe-west1.firebasedatabase.app",
  });
}

// --- 2. HELPER: EXECUTE COMMAND ---
async function execCommand(conn, command) {
  return new Promise((resolve, reject) => {
    conn.exec(command, (err, stream) => {
      if (err) return reject(err);
      let output = "";
      stream.on("data", (d) => output += d.toString());
      stream.on("close", () => resolve(output));
    });
  });
}

// --- 3. HELPER: GET ZOMBIES ON ROUTER ---
async function findZombiesOnRouter(router, validUsers) {
  return new Promise((resolve) => {
    const conn = new Client();
    conn.on("ready", async () => {
      try {
        // 1. Get List
        const output = await execCommand(conn, "/ip hotspot active print without-paging");
        
        // 2. Parse (Using the table regex that worked)
        const activeUsers = [];
        const lines = output.split(/\r?\n/);
        const tableRegex = /^\s*\d+\s+([A-Z0-9]+)\s+/;
        
        lines.forEach(line => {
          const match = line.match(tableRegex);
          if (match && match[1]) activeUsers.push(match[1]);
        });

        // 3. Identify Zombies
        const zombies = [];
        activeUsers.forEach(username => {
          if (username.toLowerCase() === "admin" || username === "default-trial") return;
          
          const dbRecord = validUsers[username];
          if (!dbRecord || (dbRecord.expiresAt && dbRecord.expiresAt < new Date())) {
            zombies.push(username);
          }
        });

        conn.end();
        resolve(zombies);

      } catch (e) {
        console.error(`Error scanning ${router.name}:`, e);
        conn.end();
        resolve([]);
      }
    });

    conn.on("error", (err) => {
      console.error(`Connection failed to ${router.name}:`, err.message);
      resolve([]);
    });

    conn.connect({ host: router.ip, port: 22, username: ROUTER_USER, password: ROUTER_PASS });
  });
}

// --- 4. HELPER: KILL USER ---
async function killUser(router, username) {
  return new Promise((resolve) => {
    const conn = new Client();
    conn.on("ready", async () => {
      console.log(`   ⚡ Kicking ${username} from ${router.name}...`);
      
      // 1. Remove from ACTIVE list (Disconnects them immediately)
      // Note: In MikroTik 'active remove', we use the ID or [find user="NAME"]
      await execCommand(conn, `/ip hotspot active remove [find user="${username}"]`);
      
      // 2. Remove from USER list (Prevents them from logging back in)
      await execCommand(conn, `/ip hotspot user remove [find name="${username}"]`);
      
      console.log(`      💀 ${username} has been terminated.`);
      conn.end();
      resolve();
    });
    
    conn.on("error", (err) => {
      console.error(`Failed to kick ${username} on ${router.name}:`, err.message);
      resolve();
    });

    conn.connect({ host: router.ip, port: 22, username: ROUTER_USER, password: ROUTER_PASS });
  });
}

// --- 5. MAIN ---
async function runKiller() {
  console.log("--- STARTING ZOMBIE REMOVAL ---");
  
  // A. Load DB
  const db = admin.firestore();
  const snapshot = await db.collection("activeHotspotUsers").get();
  const validUsers = {};
  snapshot.forEach((doc) => {
    const d = doc.data();
    if (d.status === "active") {
      validUsers[d.username] = { expiresAt: d.expiresAt ? d.expiresAt.toDate() : null };
    }
  });
  console.log(`   Loaded ${Object.keys(validUsers).length} valid users from DB.`);

  // B. Process Routers
  for (const router of ROUTERS) {
    console.log(`\n📍 Scanning ${router.name} for targets...`);
    const zombies = await findZombiesOnRouter(router, validUsers);
    
    if (zombies.length === 0) {
      console.log(`   ✅ No zombies found on ${router.name}.`);
      continue;
    }

    console.log(`   ⚠️  Found ${zombies.length} zombies. Initiating purge...`);
    
    // C. Kill them one by one
    for (const z of zombies) {
      await killUser(router, z);
      // Small delay to be gentle on the router CPU
      await new Promise(r => setTimeout(r, 500)); 
    }
  }

  console.log("\n--- PURGE COMPLETE ---");
  process.exit(0);
}

runKiller();