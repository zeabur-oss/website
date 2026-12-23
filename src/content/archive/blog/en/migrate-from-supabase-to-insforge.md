---
title: "Migrate from Supabase to Insforge: A Step-by-Step Guide"
description: An open-source toolkit to migrate your entire Supabase project—users, database, and files—without data loss.
date: 2025-11-13
author: Kyle Chung
---

## Migrate from Supabase to Insforge in Minutes: A Complete, Production-Tested Guide

Hi there, since you decided to move your project from Supabase to [Insforge](https://insforge.dev/). Migrations can be daunting. You might wonder how do you move all your users without forcing a password reset? How do you transfer every single file and update all the links? What about your database schema and all that precious data etc…

Don't worry. We got you.

This guide introduces a complete, production-tested migration toolkit designed to seamlessly transition your entire Supabase project to a self-hosted [Insforge GitHub repository](https://github.com/InsForge/InsForge) instance. We're not just talking about a partial data dump; we're talking about a full migration that preserves:

* ✅ **User Authentication** (passwords also included!)
* ✅ **Complete Database** (schema and data)
* ✅ **All Storage Files** (with exact paths)
* ✅ **Foreign Key Relationships** (by preserving User IDs)

This toolkit has been battle-tested in a real production environment, successfully migrating **39 users, 985 database rows, and over 1,500 storage files** with zero data loss. For more information on self-hosting, check out the [Insforge GitHub repository](https://github.com/InsForge/supabase-to-insforge).

Let's get started.

### Getting Started: Your Pre-Flight Checklist

Before we begin, let's get your environment set up for a smooth migration.

### 1. Prerequisites

First, ensure you have the necessary tools and access:

- **Software:**
    - Node.js (v20+)
    - PostgreSQL Client (`psql`)
- **Access:**
    - Your Supabase project credentials (API keys, database URL).
    - An active Insforge instance with an admin API key.

### 2. Environment Setup

Now, let's configure the migration tool itself.

First, clone the toolkit [Supabase to Insforge GitHub repository](https://github.com/InsForge/supabase-to-insforge) (or download the source) and install the dependencies.

```bash
# Clone the repository (if applicable)
# git clone <https://github.com/InsForge/supabase-to-insforge>

# Install dependencies
npm install

```

Next, create your environment configuration file. Copy the example file to create your own `.env` file.

```bash
cp .env.example .env

```

Now, open the newly created `.env` file and fill in the credentials for both the Supabase you decided to migrate and new Insforge projects.

### **Finding Your Supabase Credentials**

To fill out the `.env` file, you'll need three key pieces of information from your Supabase project dashboard.

1. **`SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY`**:
    - Navigate to your Supabase Project.
    - Go to **Project Settings** (the gear icon).
    - Click on **API**.
    - Here you will find your Project URL and your `service_role` secret key.
2. **`SUPABASE_DB_URL` (Your Connection String)**:
    - In your Supabase project dashboard, click the **Connect** button at the top of the page.
    - A panel will open with your database connection details.
    - Copy the URI from the **Direct connection** section.
    - **Important:** You must replace the `[YOUR-PASSWORD]` placeholder in the string with your actual database password. If you've forgotten it, you can reset it in **Project Settings** > **Database**.

![PSQL String](/archive/images/458433f8cddf4442.avif)

```
# ============================================
# Supabase Configuration
# ============================================
# Find these in credentials in the supabase settings
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_DB_URL=postgresql://postgres.xxx:[YOUR-PASSWORD]@...

# ============================================
# Insforge Configuration
# ============================================
# Your Insforge instance details
INSFORGE_API_URL=http://localhost:7130 # Or your remote URL
INSFORGE_API_KEY=your_insforge_api_key

```

### 3. Verify Your Connection

Before running the migration, let's make sure the tool can connect to both databases. Run these commands to test your connections:

```bash
# Test Supabase connection
psql "$SUPABASE_DB_URL" -c "SELECT version();"

# Test Insforge connection (adjust for your local/remote setup)
psql postgresql://postgres:postgres@localhost:5432/insforge -c "SELECT version();"

# Exit
\\q

```

If both commands execute without errors, you are ready for the main event!

---

### The Great Migration: A Step-by-Step Guide

The migration is broken down into three logical phases. Follow them in order for the best results.

### Phase 1: Migrating Your Users (Without Password Resets!)

This is often the trickiest part of any migration, but this toolkit makes it simple. We will migrate all user accounts while preserving their original passwords.

### Step 1.1: Export Users from Supabase

This command connects to your Supabase project and exports all users from the `auth.users` table into a local JSON file.

```bash
npm run export:auth

```

**Expected Output:**

```
✅ Connected to Supabase PostgreSQL
✅ Exported 39 users to auth-export.json

```

This creates a file named `auth-export.json` containing user details, including their IDs and encrypted passwords.

### Step 1.2: Import Users to Insforge

Now, we'll import the users from the `auth-export.json` file into your Insforge instance. The script preserves the original user IDs (critical for foreign keys) and their bcrypt-hashed passwords.

```bash
npm run import:auth

```

**Expected Output:**

```
✅ Connected to Insforge API
   URL: <https://your-insforge-instance.insforge.app>

📦 Loaded export data...
⬆️  Importing users...
   ✅ Imported 41/41 accounts
✅ Import complete!

```

**Pro Tip:** This script is **idempotent**, meaning you can run it multiple times without creating duplicate users. It will simply update existing records if they are found.

### Phase 2: Migrating Your Database

Next, we'll move your entire PostgreSQL database, including the schema, data, and even your Row Level Security (RLS) policies.

### Step 2.1: Export the Database Schema & Data

This command uses `pg_dump` to create a complete SQL backup of your public schemas from Supabase.

```bash
npm run export:db

```

**Expected Output:**

```
✅ Database exported successfully
   File: database-export.sql (245 KB)
```
This will generate a `database-export.sql` file.


### Step 2.2: Transform the SQL for Insforge

Supabase uses some specific functions and extensions. This script cleans the exported SQL file, removes Supabase-specific code, updates RLS policies (e.g., `auth.uid()` becomes `uid()`), and makes it compatible with Insforge.

```bash
npm run transform:db

```

**Expected Output:**

```
✅ SQL transformed for Insforge
   Output: database-export.insforge.sql

```

This creates a new, Insforge-ready file: `database-export.insforge.sql`.

### Step 2.3: Import the Database into Insforge

Finally, let's import the transformed SQL file into your Insforge project.

```bash
npm run import:db

```

**Expected Output:**

```
🗄️  Importing database to Insforge...
✅ Database import complete!
Tables affected: 12
Rows imported: 985

```

Your database schema and data are now successfully migrated!

### Phase 3: Migrating Your File Storage

The final phase is to move all your files from Supabase Storage to Insforge Storage. This process preserves the exact file paths, which is crucial for preventing broken links.

### Step 3.1: Recreate Storage Buckets

First, the script will read the list of buckets from your Supabase project and create identical ones in Insforge, preserving their public or private settings.

```bash
npm run create:buckets

```

**Expected Output:**

```
✅ Connected to Supabase PostgreSQL
📦 Found 4 buckets in Supabase:
📋 Creating bucket: generated-images (public)... ✅ Created successfully
📋 Creating bucket: raw-product-images (public)... ✅ Created successfully
...
✅ Bucket creation complete!

```

### Step 3.2: Download All Files from Supabase

This command downloads every file from all your Supabase buckets, preserving the original directory structure.

```bash
npm run export:storage

```

**Expected Output:**

```
📦 Starting storage export from Supabase...
⬇️  Downloading files...
   [1/1572] generated-images/user123/image.jpg ✅
   ...
   [1572/1572] reference-images/ref5.jpg ✅

✅ Export complete! Downloaded: 1,572 files

```

All files will be saved locally in a `storage-downloads/` directory.

### Step 3.3: Upload All Files to Insforge

Now, we'll upload all the downloaded files to their corresponding buckets in Insforge.

```bash
npm run import:storage

```

**Expected Output:**

```
📦 Found 1572 files to import
⬆️  [1/1572] generated-images/user123/scene/image.jpg... ✅ Uploaded
...
✅ Import complete! Success: 1569/1572

```

### Step 3.4: The Final Touch - Update All Storage URLs

This is the magic wand. Your database likely contains thousands of URLs pointing to Supabase Storage. This script connects to your **Insforge** database and performs a universal find-and-replace on all tables. It intelligently updates every Supabase storage URL to the new Insforge URL, even inside complex JSONB fields.

```bash
npm run update:storage-urls

```

**Expected Output:**

```
✅ Connected to Insforge API
🔄 Universal URL Replacement...
📊 Found:
   - 997 generations with Supabase URLs in input
   - 1023 generations with Supabase URLs in output
⏳ Universally updating ALL URLs...
✅ All Supabase storage URLs have been updated!

```

And that's it! Your entire project is now migrated.

---

### What's Next? Post-Migration Steps

Your data is migrated, but you're not done yet. Here are the final steps to get your application running on Insforge.

1. **Update Application Code:** Change your application's client configuration to point to your Insforge instance instead of Supabase. For detailed guidance on reconfiguring the SDK using MCP, check out our [companion blog post](/archive/blog/lovable-to-zeabur-insforge).

    ```jsx
    // Before (Supabase)
    const supabase = createClient('SUPABASE_URL', 'SUPABASE_ANON_KEY');

    // After (Insforge)
    const insforge = createClient('YOUR_INSFORGE_API_URL', 'YOUR_INSFORGE_API_KEY');

    ```

2. **End-to-End Testing:** Thoroughly test your application.
    - Can users log in with their old passwords?
    - Do images and files load correctly?
    - Do all data-related features work as expected?
3. **Clean Up:** Once you've confirmed everything is working, you can remove the temporary migration files (`storage-downloads/`, `.sql`, `.json`).

### Troubleshooting Common Issues

- **`File too large` error during storage import:** Your file exceeds the Insforge instance's upload limit. You may need to increase the limit or migrate the file manually.
- **Password login fails:** Double-check that the `import:auth` script ran successfully. The bcrypt password hashes should have been preserved as-is.
- **Connection timeout:** Verify that your IP is whitelisted in Supabase's network restrictions and that your `.env` connection strings are correct.

Happy migrating! 🚀
