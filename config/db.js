// server/config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Database connected beautifully!');
    } catch (error) {
        console.log('❌ Database connection failed (Did you add your real MongoDB link in .env?)', error.message);
        // process.exit(1);
    }
};

module.exports = connectDB;
