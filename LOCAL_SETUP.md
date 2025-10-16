# 🐳 Local Supabase Setup

Your Chronology application is now configured to use a **local Supabase instance** running in Docker containers. No cloud account needed for development!

## ✅ What's Running

Supabase has started the following services in Docker:

| Service | URL | Purpose |
|---------|-----|---------|
| **API** | http://127.0.0.1:54321 | Main REST API endpoint |
| **Studio** | http://127.0.0.1:54323 | Web UI for database management |
| **Database** | postgresql://localhost:54322 | PostgreSQL database |
| **Mailpit** | http://127.0.0.1:54324 | Email testing (auth emails) |

## 🔑 Credentials

All credentials are stored in your `.env` file:

```env
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_KEY=sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH
```

These are **local development credentials** - safe to share with your team but only work on your local machine.

## 🎯 Quick Start

### 1. Supabase is Already Running ✅
Your Supabase containers are running in the background!

### 2. Start the Nuxt Development Server
```bash
npm run dev
```

### 3. Open Your Browser
Navigate to: **http://localhost:3000**

That's it! You're ready to use Chronology.

## 🛠️ Useful Commands

### Check Supabase Status
```bash
supabase status
```

### Stop Supabase
```bash
supabase stop
```

### Start Supabase (if stopped)
```bash
supabase start
```

### Restart Supabase
```bash
supabase stop
supabase start
```

### View Logs
```bash
# All services
docker compose -f supabase/docker/docker-compose.yml logs -f

# Just database
docker logs supabase_db_chronology -f
```

### Reset Database (Clear all data)
```bash
supabase db reset
```

## 📊 Supabase Studio

Open **http://127.0.0.1:54323** in your browser to access Supabase Studio.

From Studio you can:
- 👀 **View tables**: See all your timeline entries
- ✏️ **Edit data**: Manually add/edit/delete records
- 🔍 **Run SQL**: Execute custom queries
- 📊 **Monitor**: Check API usage and logs
- 🔐 **Manage auth**: Set up authentication (if needed later)

### Login Credentials for Studio
No login required! The local instance is open by default.

## 🗄️ Database Access

### Direct PostgreSQL Access
```bash
# Using psql in the container
docker exec -it supabase_db_chronology psql -U postgres -d postgres

# Or via connection string
psql postgresql://postgres:postgres@127.0.0.1:54322/postgres
```

### View Your Tables
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "\dt"
```

### Query Timelines
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "SELECT * FROM timelines;"
```

## 📝 Database Schema

Your `timelines` table is already created with the following structure:

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `title` | TEXT | Timeline title |
| `description` | TEXT | Optional description |
| `type` | TEXT | 'person' or 'event' |
| `start_year` | INTEGER | Start year (negative for BC) |
| `end_year` | INTEGER | End year (null for ongoing) |
| `color` | TEXT | Hex color code |
| `created_at` | TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | Last update timestamp |

## 🔄 Migrations

Your migration file is located at:
```
supabase/migrations/20251015_create_timelines.sql
```

### Apply New Migrations
If you create new migration files:
```bash
supabase db reset  # Resets and applies all migrations
```

### Create a New Migration
```bash
supabase migration new your_migration_name
# Edit the generated file in supabase/migrations/
```

## 🐛 Troubleshooting

### Supabase won't start
**Check if Docker is running:**
```bash
docker ps
```

**Check if ports are available:**
```bash
lsof -i :54321  # API port
lsof -i :54322  # Database port
lsof -i :54323  # Studio port
```

**Stop and restart:**
```bash
supabase stop
supabase start
```

### Database connection errors in app
**Verify .env file exists and is correct:**
```bash
cat .env | grep SUPABASE
```

**Check Supabase is running:**
```bash
supabase status
```

### Can't access Studio
**Make sure Studio is running:**
```bash
docker ps | grep studio
```

**Try accessing directly:**
```bash
open http://127.0.0.1:54323
```

### Port conflicts
If ports are already in use, you can change them in:
```bash
supabase/config.toml
```

Then restart Supabase.

## 🚀 Testing Your Setup

### 1. Check API Health
```bash
curl http://127.0.0.1:54321/rest/v1/
```

### 2. Insert Test Data
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "
INSERT INTO timelines (title, type, start_year, end_year, color) 
VALUES ('Ancient Egypt', 'event', -3100, -30, '#f59e0b');
"
```

### 3. Query Test Data
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "
SELECT title, start_year, end_year FROM timelines;
"
```

### 4. View in App
Start your Nuxt app (`npm run dev`) and the timeline should appear!

## 📦 Docker Containers

Supabase runs multiple containers:

```bash
# List all Supabase containers
docker ps --filter "name=supabase"
```

You should see:
- `supabase_db_chronology` - PostgreSQL database
- `supabase_studio_chronology` - Studio web interface
- `supabase_kong_chronology` - API gateway
- `supabase_auth_chronology` - Authentication service
- `supabase_rest_chronology` - PostgREST API
- `supabase_realtime_chronology` - Real-time subscriptions
- `supabase_storage_chronology` - File storage
- And more...

## 🔒 Security Notes

### Local Development
- ✅ These credentials are **only for local development**
- ✅ Only accessible from your machine (127.0.0.1)
- ✅ Safe to share with your development team
- ✅ Data persists in Docker volumes

### Production
When you deploy to production:
- ❌ **DO NOT** use these local credentials
- ✅ Use a cloud Supabase instance or secure hosting
- ✅ Use proper environment variables
- ✅ Enable proper Row Level Security policies
- ✅ Use authentication

## 🌐 Moving to Cloud Supabase

When ready for production:

1. Create a project at https://supabase.com
2. Run the migration SQL in the cloud SQL editor
3. Update `.env` with cloud credentials:
   ```env
   SUPABASE_URL=https://xxxxx.supabase.co
   SUPABASE_KEY=your-cloud-anon-key
   ```
4. Deploy your app
5. Your local data won't transfer (you'll start fresh)

## 💡 Pro Tips

### Keep Data Between Restarts
Docker volumes persist your data even when containers stop. To completely reset:
```bash
supabase db reset
```

### Access Studio Anytime
Bookmark http://127.0.0.1:54323 for easy database access.

### Add Sample Data via Studio
1. Open Studio
2. Go to "Table Editor"
3. Select "timelines"
4. Click "Insert row"
5. Fill in the form

### Use GraphQL API
GraphQL endpoint: http://127.0.0.1:54321/graphql/v1

### Real-time Subscriptions
Your app can subscribe to database changes in real-time!

## 🎓 Learn More

- [Supabase Docs](https://supabase.com/docs)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Docker Docs](https://docs.docker.com/)

## 🎉 You're All Set!

Everything is configured and running. Just start your Nuxt app and you're ready to build timelines!

```bash
npm run dev
```

Then open http://localhost:3000 and start creating timelines! 🚀

