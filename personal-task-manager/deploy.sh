#!/bin/bash

# Vue.js Personal Task Manager - Deployment Script
# This script helps you deploy your application to various platforms

echo "🚀 Vue.js Personal Task Manager - Deployment Helper"
echo "=================================================="

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "📦 Building application..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ Build failed! Please fix the errors and try again."
        exit 1
    fi
    echo "✅ Build completed successfully!"
else
    echo "✅ Build folder found!"
fi

echo ""
echo "🌐 Choose your deployment platform:"
echo "1. Netlify (Recommended - Free & Easy)"
echo "2. Vercel (Free & Fast)"
echo "3. GitHub Pages (Free)"
echo "4. Firebase Hosting (Free)"
echo "5. Manual Upload"
echo "6. Exit"

read -p "Enter your choice (1-6): " choice

case $choice in
    1)
        echo ""
        echo "📋 Netlify Deployment Instructions:"
        echo "1. Push your code to GitHub:"
        echo "   git add ."
        echo "   git commit -m 'Deploy to Netlify'"
        echo "   git push origin main"
        echo ""
        echo "2. Visit https://netlify.com"
        echo "3. Click 'New site from Git'"
        echo "4. Connect your GitHub repository"
        echo "5. Deploy settings:"
        echo "   - Build command: npm run build"
        echo "   - Publish directory: dist"
        echo "6. Click 'Deploy site'"
        echo ""
        echo "✅ Your app will be live at: https://your-app-name.netlify.app"
        ;;
    2)
        echo ""
        echo "📋 Vercel Deployment Instructions:"
        echo "1. Push your code to GitHub:"
        echo "   git add ."
        echo "   git commit -m 'Deploy to Vercel'"
        echo "   git push origin main"
        echo ""
        echo "2. Visit https://vercel.com"
        echo "3. Import your GitHub repository"
        echo "4. Vercel will auto-detect Vue.js settings"
        echo "5. Click 'Deploy'"
        echo ""
        echo "✅ Your app will be live at: https://your-app-name.vercel.app"
        ;;
    3)
        echo ""
        echo "📋 GitHub Pages Deployment Instructions:"
        echo "1. Push your code to GitHub:"
        echo "   git add ."
        echo "   git commit -m 'Deploy to GitHub Pages'"
        echo "   git push origin main"
        echo ""
        echo "2. Go to your repository on GitHub"
        echo "3. Settings > Pages"
        echo "4. Source: Deploy from a branch"
        echo "5. Branch: gh-pages (will be created automatically)"
        echo "6. Save"
        echo ""
        echo "✅ Your app will be live at: https://your-username.github.io/your-repo-name"
        ;;
    4)
        echo ""
        echo "📋 Firebase Hosting Deployment Instructions:"
        echo "1. Install Firebase CLI:"
        echo "   npm install -g firebase-tools"
        echo ""
        echo "2. Login to Firebase:"
        echo "   firebase login"
        echo ""
        echo "3. Initialize Firebase:"
        echo "   firebase init hosting"
        echo ""
        echo "4. Deploy:"
        echo "   firebase deploy"
        echo ""
        echo "✅ Your app will be live at: https://your-project-id.web.app"
        ;;
    5)
        echo ""
        echo "📋 Manual Upload Instructions:"
        echo "Your built files are in the 'dist' folder."
        echo "Upload the contents of this folder to any static hosting service:"
        echo ""
        echo "Options:"
        echo "- Surge.sh: surge dist"
        echo "- Render: Upload dist folder"
        echo "- Cloudflare Pages: Upload dist folder"
        echo "- AWS S3: Upload dist contents"
        echo "- DigitalOcean App Platform: Upload dist folder"
        ;;
    6)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment instructions provided!"
echo "📖 For more details, check the README.md file."
echo "🔗 Your app will be live once you follow the steps above."
