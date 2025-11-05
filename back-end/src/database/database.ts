import mysql,{Pool} from 'mysql2/promise';
import keys from './keys';

async function createPool(): Promise<Pool>{
    const pool = await mysql.createPool(keys.database);
    const connection = await pool.getConnection();
    connection.release();
    console.log('DB is connected!!');
    return pool;
}
const poolPromise = createPool();
export default poolPromise;