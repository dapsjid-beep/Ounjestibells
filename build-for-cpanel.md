
# Deploy to cPanel Instructions

## Step 1: Build Your Project

1. Open terminal/command prompt in your project folder
2. Run these commands:

```bash
npm install
npm run build
```

This creates a `dist` folder with your website files.

## Step 2: Upload to cPanel

1. **Login to your cPanel**
2. **Open File Manager**
3. **Navigate to public_html folder**
4. **Upload all contents from the `dist` folder** (not the dist folder itself)
5. **Make sure .htaccess file is uploaded** (it handles routing)

## Step 3: File Structure on Server

Your public_html should look like:
```
public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other assets]
└── [other files]
```

## Step 4: Environment Variables

Your Supabase configuration is already included in the build, so no additional setup needed.

## Step 5: Test Your Website

1. Visit your domain
2. Test all pages and navigation
3. Test the chat system and admin dashboard
4. Verify all features work correctly

## Important Notes:

- **Always upload contents of `dist` folder, not the folder itself**
- **The .htaccess file is crucial for React routing to work**
- **Your chat system and database will continue working normally**
- **SSL certificate recommended for production use**

## Troubleshooting:

- If pages show 404 errors, check .htaccess file is uploaded
- If styles are missing, ensure assets folder is uploaded correctly
- If chat doesn't work, verify your domain allows external API calls

Your restaurant website is now ready for cPanel hosting!
