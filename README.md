# Mohamed Makawey - Portfolio Website

A modern, professional portfolio website for a Cybersecurity Engineer / Network Engineer built with pure HTML, CSS, and JavaScript (no frameworks).

## 🚀 Features

- **Modern Design**: Clean, professional UI with glassmorphism effects
- **Dark/Light Mode**: Toggle between light and dark themes with preference saved in localStorage
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Scroll reveal animations, hover effects, and transitions
- **Interactive Elements**: 
  - Certificate modal popup
  - Contact form with validation
  - Smooth scrolling navigation
  - Active section highlighting
- **Performance Optimized**: Debounced scroll events and lazy loading animations

## 📁 File Structure

```
protofil/
├── index.html          # Main HTML file
├── style.css           # All styles and themes
├── script.js           # JavaScript functionality
├── images/             # Image assets folder
│   ├── README.md       # Image requirements guide
│   ├── profile.jpg     # Profile picture
│   ├── project1.jpg   # Project images
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── cert1.jpg      # Certificate images
│   ├── cert2.jpg
│   ├── cert3.jpg
│   └── cert4.jpg
└── README.md           # This file
```

## 🎨 Color Scheme

### Light Mode
- Background: `#FB9B8F`
- Primary: `#FDC3A1`
- Secondary: `#F4F0E4`
- Cards: White with soft shadows

### Dark Mode
- Background: `#061E29`
- Primary: `#1D546D`
- Secondary: `#5F9598`
- Cards: Dark with glow shadows

## 🛠️ Setup Instructions

1. **Add Images**: Place your images in the `images/` folder according to the requirements in `images/README.md`

2. **Open the Website**: Simply open `index.html` in your web browser, or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   ```

3. **Customize Content**: Edit `index.html` to update:
   - Personal information
   - Skills and experience
   - Projects and certificates
   - Contact information

## 📱 Sections

1. **Home (Hero)**: Introduction with profile image and call-to-action buttons
2. **About Me**: Personal description with highlight cards
3. **Skills**: Categorized skills with animated progress bars
4. **Experience**: Timeline of professional experience
5. **Projects**: Project cards with images and descriptions
6. **Certificates**: Certificate gallery with modal popup
7. **Contact**: Contact form and information cards
8. **Footer**: Quick links and social media

## 🎯 Key Functionality

### Dark/Light Mode Toggle
- Click the moon/sun icon in the navbar
- Preference is saved in localStorage
- Automatically applies on page load

### Smooth Scrolling
- Click any navigation link for smooth scroll to section
- Active section is highlighted in navbar

### Certificate Modal
- Click any certificate image to view in fullscreen modal
- Close with X button, Escape key, or click outside

### Contact Form
- Form validation included
- Success message displayed on submission
- Ready to integrate with backend API

### Scroll Animations
- Elements fade in as you scroll
- Skill bars animate when scrolled into view
- Smooth transitions throughout

## 🔧 Customization

### Update Personal Information
Edit the hero section in `index.html`:
```html
<h1 class="hero-name">Your Name</h1>
<p class="hero-title">Your Title</p>
```

### Add/Remove Skills
Edit the skills section in `index.html` and update the `data-progress` attribute:
```html
<div class="skill-progress" data-progress="85"></div>
```

### Modify Colors
Edit CSS variables in `style.css`:
```css
:root {
    --bg-primary: #FB9B8F;
    --bg-secondary: #FDC3A1;
    /* ... */
}
```

## 📝 Notes

- All images should be optimized for web (use tools like TinyPNG)
- The website includes error handling for missing images
- Font Awesome icons are loaded from CDN
- Google Fonts (Poppins & Inter) are used for typography

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This portfolio template is free to use and modify for personal or commercial projects.

## 👤 Author

**Mohamed Makawey**
- Email: mohamedmakawye@gmail.com
- Phone: +20 109 715 2405
- LinkedIn: [Mohamed Makawye](https://www.linkedin.com/in/mohamed-makawye-782686345)

---

Made with ❤️ using pure HTML, CSS, and JavaScript