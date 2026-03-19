const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const User = require('../models/User');
const MoodEntry = require('../models/MoodEntry');

async function run(){
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/postpartum_dev');
  await User.deleteMany({});
  await MoodEntry.deleteMany({});
  const hash = bcrypt.hashSync('password', 10);
  const user = new User({ name: 'Demo Mom', email: 'demo@local', passwordHash: hash });
  await user.save();
  const moods = ['very_happy','happy','neutral','sad','very_sad'];
  for(let i=0;i<10;i++){
    const m = moods[Math.floor(Math.random()*moods.length)];
    const scoreMap = {very_happy:4,happy:3,neutral:2,sad:1,very_sad:0};
    await new MoodEntry({ userId: user._id, mood: m, score: scoreMap[m], notes: '' }).save();
  }
  console.log('Seed complete. Demo user: demo@local / password');
  process.exit(0);
}

run().catch(e=>{console.error(e); process.exit(1)})
