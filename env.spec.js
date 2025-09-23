import dotenv from "dotenv";

// load .env.staging
dotenv.config({ path: "./.env.development" });

// ambil variabel
let env = process.env.hello;
console.log(env);
