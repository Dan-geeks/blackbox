const admin = require("firebase-admin");
const { Client } = require("ssh2");

// --- CONFIGURATION ---
const serviceAccount = {
  "type": "service_account",
  "project_id": "stkpush-cff51",
  "private_key_id": "1d8fb773f82ce7fafdfe17d116a1cb65f7107847",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCsqemurGoJdH2Z\nS5MHPY4VlUWZl2Ar379qc5MIzNlGvwrwM0Gi55vPWTH/8Cr37BU9LY/HsHhrpJSV\nPmP6QYWbXsGQAM1BD5O2jGoW9woU6GdPs4J5mi4ZO+aMbXKlE1OpZC8VGEzNSSo7\nstOu0jXLAdVzZIo6sYhejdb+zpBYm7t7WhqFMFU2draXqn+htJzcBEpmk32KRG0B\nl4z6qtMdM8zs0ty2zpPsuQ3xEmpVVw0v0e2ffTCOqz5TTsa2p4pL2SufHonDIPr1\nd+E/h3iOCVwuyj0pKaF7JrWYkWk27lyNLPGPlhmOISYwwOvGxr6hMIwuGv3AXTEo\nX6MH4CZZAgMBAAECggEAHT/+jqD2KKpjkZnQK0iV/pmGTCXs/Jm/rVqtZK8BOt8n\nzPe97YkzZ72qPvuSZ+QGWBIVGqTOTZv4sMy8NputdNvpSgocu2IWabUhTskkW9Tg\nFYwpNQz1tMAlRxJOeuEKifZnFHmEnz0/CpR5kFLbmouxu4Xjddx359669nkLUnsu\nDEjvFCMByMTtD4QpaBHA52yDs4d56gTV0DzqN4+nar8G8YvJA66zIj5grGMUO/ef\nfKCmjcwYIZG/k+i/HTnS1ETVvc0Wz5/ZeNcmkfsbcail/pkWcNlCrYib4brhkrPK\nvnTAzglr7VOKeXRBzyRhdw1gahkl19GjkJphFjYdJQKBgQDbVx1K2xgYj1Mqo/aN\nlY/23mBdEW2G2SuJsHmYRzah7HUviM8aE2i/VYl/9n3USZkSYgw4ggTNNOyRgGqc\nMUeK4llONHAPA8OLIH676vZbHGuYSLGXSg0UqEmNTbZdREdXcgV/GBMDtn+S0Yxb\nZP8UX/Vk+GCDJ2CPrh+OCSVmRQKBgQDJhadlXpCgaJx2ia5bCdnWCNwxQvlkoOeL\n/7LGlyz9BHBuU6qyJYFsjWuWyuVGsfNEyWBifgqIp7+VHzUCHhkQJQSeGdwsQHiR\njmN/ukvfVe67McE1qkTB7pFU8t1SjPw+t64l8lg586jMK6uV1+Xee82TH6vxIsLZ\nYIS48xp7BQKBgBLxZxo76czVM/2Ow5BexlwvwGrJQohO4S+3CglYvSMm5MgCLMC3\nxGgh3woqI5vd71ZjGWMX94oxc+ztBkgPCXq5KbVTWgox7QVq/QcFt9kOj0xLmurR\n/mc2UYPenk1XxEGNG2Rqk9nSPRpU9qY+Brmfv/XEbbFmCTTfeOIvcAdxAoGAVT2E\nfftO/5rgO7+nEXkMPF2JDgk/RlJNPsmMjDXb4LYk/HXFaQ82PH1hOepeqtWQidMI\nQwD/YahbAC+wE1I51btixaE4oTswBJmO+rMJbtGBZor4J8P6y3Em5iDIfyeFdt3o\n+sIUkYbAKoR6Uqp83+vMG+Q0rY2/j4Uk/rpNxCUCgYBrcmzy/Go3SMIVv0PUVrNA\nJ4e1h06/dwq1cicUv61aL0pVRASbb5b0QeUZgIvKfw6QZuiGsv4T2FNgqkxyPh9r\n2XVlrjLqeg3H7aY740yxkrAGZbDqIqyXzg20axeFQWs0eS3+d698IMKf6c0VbN9v\nmUOTCChMHJBVRdS9OUqz/A==\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-ti3dr@stkpush-cff51.iam.gserviceaccount.com",
};

// Router Credentials
const ROUTER_USER = "admin";
const ROUTER_PASS = "79a36efb54dc5aca3b81288385df68d0dbd5635fd255fe7e2d8946c789af175e";

const ROUTERS = [
  { name: "Berul", ip: "197.232.97.225" },
];

async function debugRouter() {
  const router = ROUTERS[0]; // Just check Berul for now
  console.log(`Connecting to ${router.name} (${router.ip}) to DEBUG output...`);

  const conn = new Client();
  conn.on("ready", () => {
    console.log("SSH Ready. Executing print command...");
    // Attempting to print users
    conn.exec("/ip hotspot user print terse", (err, stream) => {
      if (err) {
        console.error("Exec Error:", err);
        conn.end();
        return;
      }
      let rawOutput = "";
      stream.on("data", (chunk) => {
        rawOutput += chunk.toString();
      });
      stream.on("close", (code) => {
        conn.end();
        console.log("\n--- RAW OUTPUT FROM ROUTER (First 1000 chars) ---");
        console.log(rawOutput.substring(0, 1000));
        console.log("\n--- END RAW OUTPUT ---");
        console.log(`Total Length: ${rawOutput.length} characters`);
      });
      stream.stderr.on("data", (data) => {
        console.log("STDERR:", data.toString());
      });
    });
  });

  conn.on("error", (err) => {
    console.error("Connection Error:", err);
  });

  conn.connect({
    host: router.ip,
    port: 22,
    username: ROUTER_USER,
    password: ROUTER_PASS,
  });
}

debugRouter();