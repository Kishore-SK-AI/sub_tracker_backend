import {config} from 'dotenv';

config ({path:`.env.${process.env.NODE_ENV || 'development'}.local`});



export const {
    PORT, NODE_ENV,
    DB_URI,
    JWT_SECRET, JWT_EXPIRES_IN,
    ARCJET_ENV,ARCJET_KEY,
    QSTASH_TOKEN,QSTASH_URL,
    SERVER_URL,
    EMAIL_PASSWORD
} = process.env;

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("EMAIL_PASSWORD:", process.env.EMAIL_PASSWORD);
console.log("PORT:", process.env.PORT);



