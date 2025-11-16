# 📰 NewsHub - Premium News Application

A beautiful, modern news application with a premium design, dark mode support, and real-time news from around the world.

## ✨ Features

- 🎨 **Premium Design** - Modern, elegant UI with smooth animations
- 🌓 **Dark Mode** - Full dark mode support with theme persistence
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop
- 🔍 **Smart Search** - Search news by keywords and topics
- 📂 **7 Categories** - Top Stories, Technology, Business, Sports, Entertainment, Science, Health
- ⚡ **Fast & Lightweight** - Optimized performance with lazy loading
- 🎭 **Smooth Animations** - Beautiful transitions and micro-interactions

## 🚀 GitHub Pages Deployment Guide

### Method 1: Deploy via GitHub Web (Easiest - No coding required!)

1. **Create a new repository**
   - Go to https://github.com/new
   - Repository name: `newshub` (or your preferred name)
   - Set to **Public**
   - Click "Create repository"

2. **Upload your files**
   - Click "uploading an existing file"
   - Drag and drop these 3 files:
     - `index.html`
     - `styles.css`
     - `script.js`
   - Write commit message: "Initial commit"
   - Click "Commit changes"

3. **Enable GitHub Pages**
   - Go to repository **Settings** (top menu)
   - Click **Pages** in left sidebar
   - Under "Source", select **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
   - Click **Save**

4. **Your site is live! 🎉**
   - Wait 1-2 minutes for deployment
   - Access at: `https://yourusername.github.io/newshub`
   - A green checkmark will appear when ready

### Method 2: Deploy via Git Command Line

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: NewsHub Premium"

# Add GitHub remote (replace with your repository URL)
git remote add origin https://github.com/yourusername/newshub.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then follow step 3 from Method 1 to enable GitHub Pages.

## 📁 File Structure

```
newshub/
│
├── index.html          # Main HTML structure
├── styles.css          # Premium styles with dark mode
├── script.js           # JavaScript with NewsAPI integration
└── README.md           # This file
```

## 🔑 API Configuration

Your NewsAPI key is already configured:
- **API Key**: `d3b7231315e94f598e6e4c29fb1ed197`
- **Location**: `script.js` (line 2)

### Free Tier Limits
- ✅ 100 requests per day
- ✅ Works on deployed sites
- ❌ Does NOT work on local `file://` 

### To Change API Key

Edit `script.js`:
```javascript
const API_KEY = 'your-api-key-here';
```

Get a free key at: https://newsapi.org

## 🎨 Customization

### Change Colors

Edit `styles.css` (lines 1-20):
```css
:root {
    --primary-color: #6366f1;      /* Change main color */
    --secondary-color: #8b5cf6;    /* Change accent color */
}
```

### Change Country

Edit `script.js` (line 78):
```javascript
// Change 'us' to any country code
url = `${BASE_URL}/top-headlines?country=gb&category=${category}...`;
```

Countries: `us`, `gb`, `ca`, `au`, `in`, `de`, `fr`, `jp`, etc.

### Add Categories

Edit `index.html` category section:
```html
<button class="category-chip" data-category="politics">
    <span class="chip-icon">🏛️</span>
    <span>Politics</span>
</button>
```

## 🐛 Troubleshooting

### News Not Loading?

**1. Check if properly deployed**
   - URL should start with `https://`
   - NOT `file:///`

**2. Open browser console (F12)**
   - Look for errors
   - Common issues:
     - `apiKeyInvalid` → Get new API key
     - `rateLimited` → Wait 24 hours
     - `CORS error` → Must deploy to GitHub Pages

**3. Verify API key**
   - Login to https://newsapi.org
   - Check if key is active
   - Free tier ONLY works on deployed sites

### Dark Mode Not Saving?

- Clear browser cache
- Check if cookies/localStorage enabled
- Try different browser

### Images Not Showing?

- Normal - some articles don't have images
- Fallback will hide image section automatically

## 📊 Browser Support

- ✅ Chrome/Edge (recommended)
- ✅ Firefox  
- ✅ Safari
- ✅ All mobile browsers

## 🔄 Updating Your Site

After deploying, to make updates:

```bash
# Make your changes to files
# Then:

git add .
git commit -m "Update: describe your changes"
git push
```

GitHub Pages auto-deploys in 1-2 minutes!

## 💡 Pro Tips

1. **Custom Domain**: In GitHub Pages settings, add your custom domain
2. **Analytics**: Add Google Analytics to track visitors
3. **Performance**: Already optimized with lazy loading
4. **SEO**: Meta tags already included
5. **Share**: Share your site URL on social media!

## 📜 License

Free for personal and educational use.

For commercial use, check [NewsAPI Terms](https://newsapi.org/terms).

## 🙏 Credits

- **News API**: [NewsAPI.org](https://newsapi.org)
- **Fonts**: [Google Fonts - Inter](https://fonts.google.com)
- **Design**: Custom premium design

## 🌟 Support

If you like this project:
- ⭐ Star the repository on GitHub
- 🔗 Share with friends
- 🐛 Report bugs via Issues
- 💡 Suggest features

---

**Built with ❤️ using vanilla JavaScript • No frameworks needed**

Deployed on GitHub Pages | Powered by NewsAPI
