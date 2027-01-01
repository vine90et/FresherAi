
import { cert, initializeApp } from "firebase-admin/app";
import { readFileSync } from "node:fs";

const serviceAccount = JSON.parse(
    readFileSync("/etc/secrets/serviceAccountKey.json", "utf8")
);

export const app = initializeApp({
    credential: cert(serviceAccount),
});
