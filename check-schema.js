import { orm } from './src/orm/index.js';

async function checkSchema() {
  try {
    console.log('Checking synonyms table schema...');
    const [rows] = await orm.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'synonyms' 
      ORDER BY ordinal_position
    `);
    
    console.log('Columns in synonyms table:');
    rows.forEach(r => console.log(`  ${r.column_name} (${r.data_type})`));
    
    process.exit(0);
  } catch (error) {
    console.error('Error checking schema:', error.message);
    process.exit(1);
  }
}

checkSchema();
