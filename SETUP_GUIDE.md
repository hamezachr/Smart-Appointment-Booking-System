# 🚀 Quick Setup Guide for Your WAMP Database

## ✅ What You've Done So Far
- Created the database: `appointment_booking` ✅
- WAMP is running on port `3306` ✅
- Your WAMP user is: `Hamza_13579` ✅

---

## 📝 Step 1: Update Your `.env` File

Open your `.env` file and update the `DATABASE_URL` with your WAMP credentials:

```env
DATABASE_URL="mysql://Hamza_13579:YOUR_WAMP_PASSWORD@localhost:3306/appointment_booking"
```

**Replace `YOUR_WAMP_PASSWORD` with your actual WAMP password for user `Hamza_13579`**

> If you don't have a password, you can use an empty string, but it's recommended to set one in WAMP.

---

## 🔧 Step 2: Run Prisma Migrations (This Creates Tables Automatically!)

Open your terminal in the project directory and run:

```bash
# Generate Prisma Client
npx prisma generate

# Create all tables automatically
npx prisma migrate dev --name init
```

### What This Does:
✅ Creates the following tables automatically:
- `users` (for user accounts)
- `services` (for appointment services)
- `time_slots` (for available time slots)
- `appointments` (for bookings)

✅ Creates all indexes and relationships
✅ Sets up all constraints (including double-booking prevention)

---

## 🌱 Step 3: Seed the Database with Sample Data (Optional but Recommended)

```bash
npm run db:seed
```

### What This Creates:
- **1 Admin account**: `admin@example.com` / `Admin123!`
- **2 User accounts**: `user@example.com` / `User123!` and `marie@example.com` / `User123!`
- **3 Services**: Consultation (30min, 50€), Coaching (60min, 80€), Formation (120min, 150€)
- **Time slots** for the next 7 days (9AM-5PM, weekdays)
- **Sample appointments** in various statuses

---

## 🎯 Step 4: Start the Application

```bash
npm run dev
```

Then open: **http://localhost:3000**

---

## 🔍 Verify Your Database

You can verify that tables were created by:

### Option 1: Using WAMP phpMyAdmin
1. Go to: `http://localhost/phpmyadmin`
2. Select database: `appointment_booking`
3. You should see 4 tables: `users`, `services`, `time_slots`, `appointments`

### Option 2: Using Prisma Studio
```bash
npm run db:studio
```
This opens a GUI at: `http://localhost:5555`

---

## ❓ FAQ

### Do I need to create tables manually in phpMyAdmin?
**NO!** Prisma migrations (`npx prisma migrate dev`) create all tables automatically based on the `schema.prisma` file.

### What if migration fails?
Check:
1. WAMP is running
2. Database `appointment_booking` exists
3. User `Hamza_13579` has permissions
4. Password in `.env` is correct
5. Port is `3306`

### Can I reset the database?
```bash
# Warning: This deletes all data!
npx prisma migrate reset
```

---

## 🎉 You're All Set!

Once migrations run successfully, your database is fully configured with all tables, relationships, and constraints!
