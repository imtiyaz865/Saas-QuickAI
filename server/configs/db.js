import { neon } from '@neondatabase/serverless';

const sql = neon(`${process.env.DATABASE_URL}`);

export default sql;
// This file is used to configure the database connection using Neon serverless.