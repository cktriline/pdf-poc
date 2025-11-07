const mysql = require('mysql2/promise');
require('dotenv').config();

async function testPageDataAPI() {
  console.log('🧪 Testing Page Data API and Database Connection...\n');
  
  // Test database connection
  const analyticsConfig = {
    host: process.env.ANALYTICS_DB_HOST || '13.234.129.143',
    port: parseInt(process.env.ANALYTICS_DB_PORT) || 3306,
    user: process.env.ANALYTICS_DB_USERNAME || 'admin',
    password: process.env.ANALYTICS_DB_PASSWORD || '123456',
    database: process.env.ANALYTICS_DB_DATABASE || 'bh202504',
  };
  
  console.log('📋 Database Config:');
  console.log('  Host:', analyticsConfig.host);
  console.log('  Port:', analyticsConfig.port);
  console.log('  User:', analyticsConfig.user);
  console.log('  Database:', analyticsConfig.database);
  console.log('');
  
  let connection;
  
  try {
    console.log('🔌 Connecting to database...');
    connection = await mysql.createConnection(analyticsConfig);
    console.log('✅ Database connection successful!\n');
    
    // Test simple query
    console.log('📊 Testing simple query...');
    const [testResult] = await connection.query('SELECT 1 as test');
    console.log('✅ Query test result:', testResult);
    console.log('');
    
    // Test instance table query
    console.log('📊 Testing instance table query...');
    const [instanceTest] = await connection.query(`
      SELECT COUNT(*) as total FROM instance WHERE q8 IS NOT NULL AND q8 IN (1, 2, 3, 4, 44) LIMIT 1
    `);
    console.log('✅ Instance table test:', instanceTest);
    console.log('');
    
    // Test raw vote share query
    console.log('📊 Testing Raw Vote Share query...');
    const [rawVoteShare] = await connection.query(`
      SELECT inst.q8 as party_code, COUNT(*) as total_count 
      FROM instance inst 
      WHERE inst.q8 IS NOT NULL AND inst.q8 IN (1, 2, 3, 4, 44) 
      GROUP BY inst.q8 
      ORDER BY CASE inst.q8 WHEN 1 THEN 1 WHEN 2 THEN 2 WHEN 4 THEN 3 WHEN 3 THEN 4 WHEN 44 THEN 5 ELSE 6 END
    `);
    console.log('✅ Raw Vote Share query result:');
    console.log('   Rows:', rawVoteShare.length);
    rawVoteShare.forEach(row => {
      console.log(`   Party Code ${row.party_code}: ${row.total_count} records`);
    });
    console.log('');
    
    // Test API endpoint if server is running
    console.log('🌐 Testing API endpoint...');
    try {
      const http = require('http');
      const response = await new Promise((resolve, reject) => {
        const req = http.get('http://localhost:4001/api/report/page/4/data', (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => {
            try {
              resolve({ status: res.statusCode, data: JSON.parse(data) });
            } catch (e) {
              resolve({ status: res.statusCode, data: data });
            }
          });
        });
        req.on('error', reject);
        req.setTimeout(5000, () => reject(new Error('Request timeout')));
      });
      
      if (response.status === 200) {
        console.log('✅ API endpoint working!');
        console.log('   Success:', response.data.success);
        console.log('   Parties:', response.data.partyOrder ? response.data.partyOrder.length : 0);
        if (response.data.data) {
          const parties = Object.keys(response.data.data);
          console.log('   Data for parties:', parties.join(', '));
          if (parties.length > 0) {
            console.log('   Sample data (AITC):', JSON.stringify(response.data.data['AITC'], null, 2));
          }
        }
      } else {
        console.log('❌ API returned error:', response.status);
        console.log('   Response:', JSON.stringify(response.data, null, 2));
      }
    } catch (apiError) {
      console.log('⚠️  API endpoint not accessible (server may not be running)');
      console.log('   Error:', apiError.message);
      console.log('   💡 Start server with: npm start');
    }
    
    console.log('\n✅ All tests completed!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n🔌 Database connection closed');
    }
  }
}

testPageDataAPI();

