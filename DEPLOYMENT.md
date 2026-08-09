# NEXORA Deployment Guide

Complete guide for deploying NEXORA to production on various platforms.

## 🌐 Deployment Options

| Platform | Best For | Difficulty | Cost |
|----------|----------|-----------|------|
| **Manus** | Recommended | Easy | Included |
| **Vercel** | Frontend only | Easy | Free/Paid |
| **Railway** | Full-stack | Medium | Paid |
| **Render** | Full-stack | Medium | Free/Paid |
| **Docker + VPS** | Full control | Hard | Varies |
| **AWS** | Enterprise | Hard | Varies |

## 🎯 Option 1: Deploy to Manus (Recommended)

NEXORA is pre-configured for Manus hosting with auto-publish enabled.

### 1.1 Prerequisites

- Manus account (https://manus.im)
- Project initialized in Manus

### 1.2 Deployment Steps

1. **Save a checkpoint** (automatically publishes)
   ```bash
   # In Manus Management UI
   # Click "Save Checkpoint" button
   # Or via API:
   curl -X POST https://api.manus.im/projects/deploy \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"projectId":"zarion-academic-mvp"}'
   ```

2. **Access your live domain**
   - Default: `zarionmvp-gkr3d7nr.manus.space`
   - Custom domain: Configure in Manus Settings → Domains

3. **Monitor deployment**
   - View logs in Manus Dashboard
   - Check health status
   - Monitor performance metrics

### 1.3 Custom Domain Setup

1. Go to Manus Dashboard → Settings → Domains
2. Click "Add Domain"
3. Enter your domain (e.g., `nexora.yourcompany.com`)
4. Follow DNS configuration instructions
5. Verify domain ownership
6. Domain is live within 24 hours

### 1.4 Environment Variables

In Manus Management UI:

1. Go to Settings → Secrets
2. Add required variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `VITE_APP_ID`
   - `OAUTH_SERVER_URL`
   - `BUILT_IN_FORGE_API_KEY`

3. Save and redeploy

## 🚀 Option 2: Deploy to Vercel (Frontend Only)

Best for frontend-only deployment with backend elsewhere.

### 2.1 Prerequisites

- Vercel account (https://vercel.com)
- GitHub repository connected

### 2.2 Deployment Steps

1. **Connect GitHub Repository**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select `nexora-academic-mvp`

2. **Configure Project**
   - Framework: `Other`
   - Build Command: `pnpm build`
   - Output Directory: `dist/client`
   - Install Command: `pnpm install`

3. **Set Environment Variables**
   - Add all `VITE_*` variables
   - Add `VITE_FRONTEND_FORGE_API_KEY`

4. **Deploy**
   - Click "Deploy"
   - Wait for build completion
   - Access live URL

### 2.3 Continuous Deployment

Every push to `main` branch automatically deploys:

```bash
git push origin main
# Vercel automatically builds and deploys
```

### 2.4 Custom Domain

1. Go to Project Settings → Domains
2. Click "Add Domain"
3. Enter your domain
4. Update DNS records (instructions provided)
5. Domain is live

## 🚂 Option 3: Deploy to Railway

Full-stack deployment with database.

### 3.1 Prerequisites

- Railway account (https://railway.app)
- GitHub repository connected

### 3.2 Deployment Steps

1. **Create New Project**
   - Go to https://railway.app/new
   - Click "Deploy from GitHub repo"
   - Select `nexora-academic-mvp`

2. **Add Services**
   - Click "Add Service" → MySQL
   - Configure database settings
   - Note the connection string

3. **Configure Environment**
   - Go to Project → Variables
   - Add all required environment variables:
     ```
     DATABASE_URL=mysql://...
     JWT_SECRET=...
     VITE_APP_ID=...
     ```

4. **Deploy**
   - Railway automatically builds and deploys
   - Monitor logs in real-time

### 3.3 Custom Domain

1. Go to Project → Settings → Domain
2. Click "Generate Domain"
3. Or add custom domain with DNS configuration

## 🌐 Option 4: Deploy to Render

Full-stack deployment with PostgreSQL/MySQL.

### 4.1 Prerequisites

- Render account (https://render.com)
- GitHub repository connected

### 4.2 Deployment Steps

1. **Create Web Service**
   - Go to https://dashboard.render.com
   - Click "New +" → "Web Service"
   - Connect GitHub repository

2. **Configure Service**
   - **Name**: `nexora-api`
   - **Environment**: `Node`
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Plan**: Free or Paid

3. **Add Database**
   - Click "New +" → "MySQL"
   - Configure database name and credentials

4. **Set Environment Variables**
   - In Web Service settings, add:
     ```
     DATABASE_URL=mysql://...
     JWT_SECRET=...
     NODE_ENV=production
     ```

5. **Deploy**
   - Render automatically deploys on push
   - Monitor build logs

### 4.3 Custom Domain

1. Go to Web Service → Settings → Custom Domain
2. Enter your domain
3. Update DNS records
4. Domain is live

## 🐳 Option 5: Deploy with Docker

Self-hosted deployment with full control.

### 5.1 Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build application
RUN pnpm build

# Expose port
EXPOSE 3000

# Start server
CMD ["pnpm", "start"]
```

### 5.2 Create docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: mysql://root:password@db:3306/nexora
      JWT_SECRET: ${JWT_SECRET}
      VITE_APP_ID: ${VITE_APP_ID}
      NODE_ENV: production
    depends_on:
      - db
    restart: always

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: nexora
    volumes:
      - db_data:/var/lib/mysql
    restart: always

volumes:
  db_data:
```

### 5.3 Build and Run

```bash
# Build image
docker build -t nexora:latest .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="mysql://user:pass@localhost:3306/nexora" \
  -e JWT_SECRET="your_secret" \
  nexora:latest

# Or use docker-compose
docker-compose up -d
```

### 5.4 Deploy to VPS

1. **SSH into VPS**
   ```bash
   ssh root@your-vps-ip
   ```

2. **Install Docker**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   ```

3. **Clone repository**
   ```bash
   git clone https://github.com/YourUsername/nexora-academic-mvp.git
   cd nexora-academic-mvp
   ```

4. **Create .env file**
   ```bash
   cat > .env << 'EOF'
   DATABASE_URL=mysql://user:pass@db:3306/nexora
   JWT_SECRET=your_secure_secret
   VITE_APP_ID=your_app_id
   NODE_ENV=production
   EOF
   ```

5. **Start services**
   ```bash
   docker-compose up -d
   ```

6. **Configure reverse proxy (Nginx)**
   ```nginx
   server {
     listen 80;
     server_name nexora.yourcompany.com;

     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

7. **Enable SSL with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d nexora.yourcompany.com
   ```

## 🔒 Security Checklist

Before deploying to production:

- ✅ **Environment Variables**: All secrets in environment, not in code
- ✅ **Database**: Use strong passwords, enable SSL
- ✅ **HTTPS**: Enable SSL/TLS certificate
- ✅ **CORS**: Configure allowed origins
- ✅ **Rate Limiting**: Implement rate limiting on API
- ✅ **Authentication**: Verify OAuth configuration
- ✅ **Logging**: Enable and monitor logs
- ✅ **Backups**: Set up automated database backups
- ✅ **Monitoring**: Set up error tracking (e.g., Sentry)
- ✅ **Updates**: Keep dependencies updated

## 📊 Monitoring & Maintenance

### 1. Set Up Error Tracking

**Sentry Integration:**

```bash
npm install @sentry/node
```

```typescript
// server/_core/index.ts
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### 2. Monitor Performance

- Use platform-specific dashboards (Manus, Vercel, Railway)
- Monitor database query performance
- Track API response times
- Set up alerts for errors

### 3. Database Backups

**Automated backups:**

```bash
# Weekly backup script
0 2 * * 0 mysqldump -u root -p$MYSQL_PASSWORD nexora > /backups/nexora-$(date +\%Y\%m\%d).sql
```

### 4. Log Aggregation

**View logs:**

```bash
# Manus
manus-webdev-logs --limit 100

# Docker
docker logs -f nexora-app

# Railway
railway logs
```

## 🔄 Continuous Integration/Deployment

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - uses: pnpm/action-setup@v2
        with:
          version: 10
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm check
      - run: pnpm test
      - run: pnpm build
      
      - name: Deploy to Manus
        run: |
          curl -X POST https://api.manus.im/projects/deploy \
            -H "Authorization: Bearer ${{ secrets.MANUS_TOKEN }}" \
            -d '{"projectId":"zarion-academic-mvp"}'
```

## 🆘 Troubleshooting Deployment

### Issue: Database Connection Failed

**Solution:**
```bash
# Verify connection string
echo $DATABASE_URL

# Test connection
mysql -u user -p -h host -D database -e "SELECT 1;"
```

### Issue: Build Fails

**Solution:**
```bash
# Clear cache and rebuild
rm -rf node_modules dist
pnpm install
pnpm build
```

### Issue: Environment Variables Not Set

**Solution:**
```bash
# Verify in production
env | grep VITE_

# Restart service
docker restart nexora-app
# or
railway up
```

### Issue: High Memory Usage

**Solution:**
```bash
# Increase Node memory limit
NODE_OPTIONS=--max-old-space-size=2048 pnpm start

# Or in docker-compose
environment:
  NODE_OPTIONS: "--max-old-space-size=2048"
```

## 📈 Scaling Considerations

### For High Traffic

1. **Database Optimization**
   - Add indexes on frequently queried columns
   - Implement caching (Redis)
   - Use read replicas

2. **API Optimization**
   - Implement pagination
   - Add response caching
   - Use CDN for static assets

3. **Infrastructure**
   - Use load balancer
   - Scale horizontally (multiple instances)
   - Use auto-scaling based on metrics

### Example: Redis Caching

```typescript
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

export async function getCachedTasks(userId: number) {
  const cached = await redis.get(`tasks:${userId}`);
  if (cached) return JSON.parse(cached);
  
  const tasks = await db.select().from(tasks).where(eq(tasks.userId, userId));
  await redis.setex(`tasks:${userId}`, 3600, JSON.stringify(tasks));
  return tasks;
}
```

## 📚 Additional Resources

- **Manus Docs**: https://docs.manus.im
- **Vercel Docs**: https://vercel.com/docs
- **Railway Docs**: https://docs.railway.app
- **Render Docs**: https://render.com/docs
- **Docker Docs**: https://docs.docker.com
- **Node.js Best Practices**: https://nodejs.org/en/docs/guides/

---

**Choose the deployment option that best fits your needs and infrastructure!**
