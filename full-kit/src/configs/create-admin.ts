#!/usr/bin/env node
/**
 * Script to create an initial admin user
 * Usage: 
 *   - For development: npx tsx scripts/create-admin.ts
 *   - For production: ADMIN_SETUP_TOKEN=your-secure-token npx tsx scripts/create-admin.ts
 */

import { hashPassword } from '@/configs/auth';
import prisma from '@/lib/prisma';
import dotenv from 'dotenv';
import readline from 'readline';
import { execSync } from 'child_process';

// Load environment variables
dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const prompt = (query: string): Promise<string> => {
  return new Promise((resolve) => {
    rl.question(query, (answer) => {
      resolve(answer);
    });
  });
};

const run = async () => {
  try {
    console.log('🚀 Setting up admin account\n');

    // Check if admin already exists
    const existingAdmin = await prisma.$queryRaw`
      SELECT id FROM user WHERE role = 'admin' LIMIT 1
    ` as any[];

    if (existingAdmin.length > 0) {
      console.log('❌ Admin user already exists');
      process.exit(1);
    }

    // Get admin details
    const email = await prompt('📧 Admin email (default: admin@example.com): ') || 'admin@example.com';
    const password = await prompt('🔑 Admin password (min 8 characters): ');
    
    if (!password || password.length < 8) {
      console.log('❌ Password must be at least 8 characters');
      process.exit(1);
    }

    const name = await prompt('👤 Admin name (default: Admin): ') || 'Admin';

    console.log('\nCreating admin account...');

    // Hash the password
    const passwordHash = await hashPassword(password);

    // Create admin user
    await prisma.$executeRaw`
      INSERT INTO user (
        email,
        password_hash,
        name,
        username,
        status,
      ) VALUES (
        ${email},
        ${passwordHash},
        ${name},
        'admin',
        "ONLINE",
      )
    `;

    console.log('\n✅ Admin account created successfully!');
    console.log('\nAdmin details:');
    console.log(`  Email: ${email}`);
    console.log(`  Name: ${name}`);
    console.log('\nYou can now log in to the admin dashboard.');

  } catch (error) {
    console.error('\n❌ Error creating admin account:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    rl.close();
  }
};

// Run the script
run();
