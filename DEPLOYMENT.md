# Deployment Guide for School Management System

## GitHub Pages Deployment

This application is ready to be deployed to GitHub Pages. Follow these steps:

### 1. Create a GitHub Repository
1. Go to https://github.com and log in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Give your repository a name (e.g., "school-management-system")
4. Make sure to keep it public (required for GitHub Pages)
5. Do NOT initialize with a README
6. Click "Create repository"

### 2. Push Your Code to GitHub
1. Open a terminal/command prompt in your project folder (c:\Users\jiir\Alnour)
2. Run these commands:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
   git push -u origin main
   ```
   Replace YOUR_USERNAME with your GitHub username and YOUR_REPOSITORY_NAME with your repository name.

### 3. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to the "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Select "main" branch and "/ (root)" folder
6. Click "Save"
7. Wait a few minutes for GitHub to build and deploy your site

### 4. Access Your Live Site
After deployment, your site will be available at:
`https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

For example: `https://johnsmith.github.io/school-management-system/`

## Login Credentials
The system comes with default users:
- Administrator: username `admin`, password `admin123`
- Teacher: username `teacher`, password `teacher123`
- Staff: username `staff`, password `staff123`

## Notes
- All data is stored in the browser's localStorage
- Each user will have their own data separate from others
- To reset data, clear your browser's localStorage for the site