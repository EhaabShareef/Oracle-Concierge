import { models } from './src/orm/models.js';

async function debugSynonyms() {
  try {
    console.log('Testing synonyms queries...');
    
    // Test basic find
    console.log('1. Testing basic find...');
    const synonyms = await models.Synonyms.find();
    console.log('✅ Basic find works, found', synonyms.length, 'synonyms');
    
    // Test findByTarget
    console.log('2. Testing findByTarget...');
    const tableSynonyms = await models.Synonyms.findByTarget('table', 'OPERA.GUEST_LOGIN_USERS');
    console.log('✅ findByTarget works, found', tableSynonyms.length, 'synonyms');
    
    // Test getAllSynonyms
    console.log('3. Testing getAllSynonyms...');
    const allSynonyms = await models.Synonyms.getAllSynonyms();
    console.log('✅ getAllSynonyms works, found', allSynonyms.length, 'synonyms');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error in synonyms query:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

debugSynonyms();
