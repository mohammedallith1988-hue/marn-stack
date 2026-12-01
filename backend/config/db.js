import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const {PGHOST, PGDATABASE, PGUSER, PGPASSWORD} = process.env;

export const sql = neon (
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require&channel_binding=require`
)


// postgresql://neondb_owner:npg_gDJ6s5jTNOtS@ep-holy-bonus-bcla1kn6-pooler.c-16.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require