import dbConnect from '../lib/db';
import User from '../models/User';

async function seedAdmin() {
  await dbConnect();

  const adminEmail = process.env.ADMIN_EMAIL || 'princerajpiyush84@gmail.com';

  const existing = await User.findOne({ email: adminEmail });

  if (existing) {
    console.log('✅ Admin user already exists');
    process.exit(0);
  }

  const admin = new User({
    name: process.env.ADMIN_NAME || 'Prince Raj',
    email: adminEmail,
    password: process.env.ADMIN_PASSWORD || 'Prince@123',
    role: 'admin',
  });

  await admin.save();
  console.log('✅ Admin user created successfully!');
  console.log(`Email: ${adminEmail}`);
  console.log(`Password: ${process.env.ADMIN_PASSWORD || 'Prince@123'}`);
  console.log('You can now log in at /admin/login');
  process.exit(0);
}

seedAdmin().catch(console.error);
