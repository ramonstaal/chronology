# 🔧 Troubleshooting Guide

## Styling Issues

### App has no styling / looks unstyled

**Solution 1: Hard Refresh Your Browser**
```
Chrome/Firefox/Edge: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
Safari: Cmd+Option+R
```

**Solution 2: Clear Build Cache and Restart**
```bash
# Stop the dev server (Ctrl+C)

# Clear cache
rm -rf .nuxt node_modules/.vite

# Restart dev server
npm run dev
```

**Solution 3: Clear Browser Cache**
1. Open Developer Tools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

**Solution 4: Check Browser Console**
1. Press F12 to open Developer Tools
2. Go to "Console" tab
3. Look for any errors (red text)
4. Check "Network" tab for failed CSS requests

### CSS not loading

**Check if CSS files are being served:**
```bash
curl -I http://localhost:3000/_nuxt/
```

**Restart dev server:**
```bash
# Kill any existing processes
pkill -f "npm run dev"

# Start fresh
npm run dev
```

## Supabase Issues

### "Failed to fetch timelines" error

**Check if Supabase is running:**
```bash
supabase status
```

**If not running, start it:**
```bash
supabase start
```

**Check .env file exists:**
```bash
cat .env | grep SUPABASE
```

**Verify API endpoint:**
```bash
curl http://127.0.0.1:54321/rest/v1/
```

### Can't connect to database

**Check Docker containers:**
```bash
docker ps | grep supabase
```

**Restart Supabase:**
```bash
supabase stop
supabase start
```

**Check database is accessible:**
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "\dt"
```

## Development Server Issues

### Port 3000 already in use

**Find and kill the process:**
```bash
# Find process using port 3000
lsof -ti:3000

# Kill it
lsof -ti:3000 | xargs kill
```

**Or use a different port:**
```bash
PORT=3001 npm run dev
```

### "EADDRINUSE" error

**Kill all Node processes:**
```bash
pkill -f node
```

**Then restart:**
```bash
npm run dev
```

### Dev server won't start

**Check Node.js version:**
```bash
node --version  # Should be 18 or higher
```

**Reinstall dependencies:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Check for port conflicts:**
```bash
lsof -i :3000
lsof -i :54321  # Supabase API
lsof -i :54322  # Database
```

## Browser Issues

### Page is blank

1. **Check browser console** (F12) for errors
2. **Try a different browser**
3. **Clear browser cache** completely
4. **Disable browser extensions** that might interfere

### Components not interactive

**Hard refresh:**
```
Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux)
```

**Check JavaScript is enabled:**
- Go to browser settings
- Ensure JavaScript is enabled

### Modal won't open

**Check browser console** for errors:
1. Press F12
2. Try clicking "Add Timeline"
3. Look for any red errors in console

## Database Issues

### Table doesn't exist

**Check if migration ran:**
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "\dt"
```

**Reapply migration:**
```bash
supabase db reset
```

### Can't see data in app

**Check data exists in database:**
```bash
docker exec supabase_db_chronology psql -U postgres -d postgres -c "SELECT * FROM timelines;"
```

**Check API is accessible:**
```bash
curl -H "apikey: sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH" \
  http://127.0.0.1:54321/rest/v1/timelines
```

### Data not persisting

**Check Docker volumes:**
```bash
docker volume ls | grep supabase
```

**Reset database (WARNING: Deletes all data):**
```bash
supabase db reset
```

## Performance Issues

### App is slow

**Check if running in development mode:**
- Development mode is slower than production
- This is normal!

**Build for production:**
```bash
npm run build
npm run preview
```

**Check system resources:**
- Close other applications
- Check Docker Desktop resource usage

### Timeline scrolling is laggy

**Reduce number of timelines:**
- Test with fewer timelines first
- Performance degrades with 50+ timelines

**Check browser performance:**
- Close unnecessary browser tabs
- Update your browser to latest version

## Module Issues

### "Cannot find module" errors

**Reinstall dependencies:**
```bash
rm -rf node_modules package-lock.json .nuxt
npm install
```

### TypeScript errors

**Regenerate types:**
```bash
rm -rf .nuxt
npm run dev
```

The .nuxt folder contains auto-generated TypeScript definitions.

## Docker Issues

### Docker not running

**Start Docker Desktop:**
- Open Docker Desktop application
- Wait for it to fully start

**Check Docker is running:**
```bash
docker ps
```

### Supabase containers won't start

**Check Docker disk space:**
```bash
docker system df
```

**Clean up if needed:**
```bash
docker system prune
```

**Restart Docker Desktop:**
- Quit Docker Desktop
- Start it again
- Wait 30 seconds
- Try `supabase start` again

### Port conflicts with other Docker containers

**List all containers:**
```bash
docker ps -a
```

**Stop conflicting containers:**
```bash
docker stop <container-name>
```

## Network Issues

### Can't access localhost:3000

**Check firewall:**
- Temporarily disable firewall to test
- Add exception for Node.js

**Try 127.0.0.1 instead:**
```
http://127.0.0.1:3000
```

**Check if port is listening:**
```bash
lsof -i :3000
```

## Common Error Messages

### "fetch failed"
- Check Supabase is running: `supabase status`
- Check .env file has correct URL
- Restart Supabase: `supabase stop && supabase start`

### "CORS error"
- Normal for local development
- Make sure you're accessing via localhost:3000
- Don't access via IP address

### "Module not found"
- Run `npm install` again
- Delete node_modules and reinstall

### "Cannot connect to database"
- Check Docker is running
- Restart Supabase: `supabase stop && supabase start`
- Check database port: `lsof -i :54322`

## Still Having Issues?

### Collect Debug Information

1. **Check versions:**
```bash
node --version
npm --version
docker --version
supabase --version
```

2. **Check what's running:**
```bash
docker ps
lsof -i :3000
lsof -i :54321
```

3. **Check logs:**
```bash
# Nuxt logs (in terminal where npm run dev is running)
# Docker logs
docker logs supabase_db_chronology
```

4. **Browser console:**
- Press F12
- Screenshot any errors
- Check Network tab for failed requests

### Nuclear Option (Start Fresh)

If nothing works, reset everything:

```bash
# 1. Stop everything
pkill -f "npm run dev"
supabase stop

# 2. Clean everything
rm -rf node_modules package-lock.json .nuxt
docker system prune -a

# 3. Reinstall
npm install

# 4. Restart Supabase
supabase start

# 5. Restart dev server
npm run dev
```

### Get More Help

- Check browser console (F12) for detailed errors
- Check terminal output for error messages
- Review the code in components/ for any typos
- Verify all files from the setup are present

