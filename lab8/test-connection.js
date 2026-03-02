const { MongoClient } = require('mongodb');

async function testConnection() {
    // Try with assignment3user (your known working user)
    const uri = 'mongodb+srv://assignment3user:password123pass@cluster0.8vfxf.mongodb.net/lab8?retryWrites=true&w=majority';
    
    console.log('Testing connection...');
    const client = new MongoClient(uri);
    
    try {
        await client.connect();
        console.log('✅ CONNECTED!');
        
        // Try to access lab8 database
        const db = client.db('lab8');
        const collections = await db.listCollections().toArray();
        console.log('Collections in lab8:', collections.map(c => c.name));
        
        await client.close();
    } catch (error) {
        console.log('❌ Failed:', error.message);
    }
}

testConnection();