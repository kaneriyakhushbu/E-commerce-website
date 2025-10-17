# Vercel Deployment Guide - Fashion Store

## તમારા પ્રોજેક્ટને Vercel પર ડિપ્લોય કરવાની સ્ટેપ્સ:

### 1. MongoDB Atlas સેટઅપ (જરૂરી)
તમારો પ્રોજેક્ટ હાલમાં local MongoDB વાપરે છે. Vercel પર ડિપ્લોય કરવા માટે MongoDB Atlas જરૂરી છે:

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) પર જાઓ
2. Free account બનાવો
3. New Cluster બનાવો (Free tier M0)
4. Database Access માં નવો user બનાવો
5. Network Access માં `0.0.0.0/0` add કરો (allow from anywhere)
6. Connection string કોપી કરો (જેવું કે: `mongodb+srv://username:password@cluster.mongodb.net/fashion-store`)

### 2. GitHub Repository બનાવો

1. [GitHub](https://github.com) પર જાઓ
2. New Repository બનાવો (નામ: fashion-store)
3. તમારા કમ્પ્યુટર પર આ commands ચલાવો:

```bash
cd c:\Users\DELL\Downloads\fashion-store
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fashion-store.git
git push -u origin main
```

### 3. Vercel પર ડિપ્લોય કરો

#### Option A: Vercel Website થી (સરળ)

1. [Vercel](https://vercel.com) પર જાઓ
2. GitHub સાથે Sign up/Login કરો
3. "Add New Project" ક્લિક કરો
4. તમારી GitHub repository select કરો
5. Environment Variables add કરો:
   - `MONGODB_URI` = તમારી MongoDB Atlas connection string
   - `NEXTAUTH_SECRET` = કોઈ પણ random string (generate કરો: https://generate-secret.vercel.app/32)
   - `NEXTAUTH_URL` = તમારી Vercel URL (જેવી કે: https://fashion-store.vercel.app)
6. "Deploy" ક્લિક કરો

#### Option B: Vercel CLI થી

```bash
# Vercel CLI install કરો
npm i -g vercel

# Login કરો
vercel login

# Deploy કરો
vercel

# Production માં deploy કરો
vercel --prod
```

### 4. Environment Variables સેટ કરો

Vercel Dashboard માં જઈને:
1. તમારા project પર ક્લિક કરો
2. Settings → Environment Variables
3. આ variables add કરો:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fashion-store
NEXTAUTH_SECRET=your-generated-secret-key
NEXTAUTH_URL=https://your-app-name.vercel.app
```

### 5. Deployment પછી

- તમારી site આ URL પર available થશે: `https://your-app-name.vercel.app`
- દરેક વખતે તમે GitHub પર push કરશો, automatic deploy થશે
- Vercel Dashboard માં logs અને analytics જોઈ શકો છો

## Important Notes:

⚠️ **Local MongoDB કામ નહીં કરે**: Vercel serverless છે, તેથી MongoDB Atlas જરૂરી છે

⚠️ **Environment Variables**: Production માં સાચી values use કરો

⚠️ **Build Errors**: જો build fail થાય તો Vercel logs check કરો

## Troubleshooting:

### Build Failed?
- `npm run build` locally ચલાવીને check કરો
- TypeScript errors fix કરો
- Dependencies properly install થયા છે કે નહીં check કરો

### Database Connection Error?
- MongoDB Atlas connection string check કરો
- Network Access settings check કરો
- Username/Password correct છે કે નહીં verify કરો

### Environment Variables Not Working?
- Vercel Dashboard માં variables check કરો
- Redeploy કરો after adding variables
- Variable names exactly match કરે છે કે નહીં check કરો

## Support:

જો કોઈ issue આવે તો:
1. Vercel Dashboard → Deployments → Logs check કરો
2. Browser console માં errors check કરો
3. MongoDB Atlas logs check કરો
