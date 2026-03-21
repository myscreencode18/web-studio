import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'

import bcrypt from 'bcryptjs'

import Admin from './models/Admin.js'




const createAdmin = async () => {
  try {
    // DB connect
    console.log('MONGO_URI:', process.env.MONGO_URI)
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('DB connected')

    // password hash
    const hashedPassword = await bcrypt.hash('nexus@2025', 10)

    // check if already exists
    const existing = await Admin.findOne({ username: 'admin' })

    if (existing) {
      console.log('⚠️ Admin already exists')
      process.exit()
    }

    // create admin
    await Admin.create({
      username: 'admin',
      password: hashedPassword,
    })

    console.log('✅ Admin created successfully')
    process.exit()

  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

createAdmin()