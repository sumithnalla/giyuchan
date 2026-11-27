# Hosting Configuration Guide

This guide explains how to configure different hosting providers for proper SPA routing.

## Files Created for SPA Routing Support

### 1. `.htaccess` (Apache/Hostinger/GoDaddy)
- Handles client-side routing for Apache servers
- Includes compression and caching rules
- Place in the root directory of your website

### 2. `nginx.conf` (Nginx)
- Configuration for Nginx servers
- Includes SPA routing, compression, and security headers
- Copy contents to your Nginx server configuration

### 3. `_redirects` (Netlify)
- Netlify-specific redirect rules
- Already configured for SPA routing
- Place in the `public` folder

### 4. `vercel.json` (Vercel)
- Vercel configuration with rewrites and headers
- Includes security headers and caching rules
- Place in the root directory

### 5. `web.config` (IIS/Windows Hosting)
- IIS configuration for Windows hosting
- Handles SPA routing and compression
- Place in the root directory

### 6. `404.html` (GitHub Pages)
- Custom 404 page with SPA fallback logic
- Required for GitHub Pages to work with client-side routing
- Place in the root directory

## Hosting Provider Setup Instructions

### Hostinger/GoDaddy (Apache)
1. Upload all files to your hosting root directory
2. The `.htaccess` file will automatically handle SPA routing
3. No additional configuration needed

### Netlify
1. Deploy your site to Netlify
2. The `_redirects` file will automatically be detected
3. No additional configuration needed

### Vercel
1. Deploy your site to Vercel
2. The `vercel.json` file will automatically be detected
3. No additional configuration needed

### GitHub Pages
1. Enable GitHub Pages in your repository settings
2. The `404.html` file will handle SPA routing
3. No additional configuration needed

### Nginx
1. Copy the contents of `nginx.conf` to your Nginx server configuration
2. Restart Nginx server
3. No additional configuration needed

### IIS/Windows Hosting
1. Upload the `web.config` file to your website root
2. IIS will automatically use this configuration
3. No additional configuration needed

## Testing

After deployment, test the following:
1. Navigate to `/payment` directly in the browser
2. Navigate to `/add-ons` directly in the browser
3. Navigate to `/booking-success` directly in the browser
4. Refresh any subpage - it should load correctly
5. Bookmark any subpage - it should open correctly

All routes should now work correctly across all hosting providers.
