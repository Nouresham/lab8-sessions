const { MongoClient } = require('mongodb');

async function checkDatabase() {
    const uri = 'mongodb+srv://assignment3user:password123pass@cluster0.8vfxf.mongodb.net/lab8?retryWrites=true&w=majority';
    const client = new MongoClient(uri);
    
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
        
        const db = client.db('lab8');
        
        // Check UserAccounts collection
        const users = db.collection('UserAccounts');
        const userCount = await users.countDocuments();
        console.log(`📊 UserAccounts has ${userCount} documents`);
        
        if (userCount > 0) {
            const allUsers = await users.find({}).toArray();
            console.log("Users in database:");
            allUsers.forEach(user => {
                console.log(`  - ${user.Username} (${user.AccountType})`);
            });
        } else {
            console.log("❌ No users found in UserAccounts!");
        }
        
        // Check SessionData collection
        const sessions = db.collection('SessionData');
        const sessionCount = await sessions.countDocuments();
        console.log(`📊 SessionData has ${sessionCount} documents`);
        
        await client.close();
    } catch (error) {
        console.log("❌ Connection failed:", error.message);
    }
}

checkDatabase();