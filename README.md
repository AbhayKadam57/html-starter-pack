# HTML Starter Pack

A modern, responsive HTML starter pack with theming capabilities, smooth animations, and comprehensive tooling for building beautiful websites.

## ✨ Features

- **🎨 Dynamic Theming**: 5 built-in color themes with easy customization
- **📱 Fully Responsive**: Optimized for desktop, laptop, tablet, and mobile
- **🚀 Modern Animations**: GSAP-powered scroll animations and interactions
- **🎠 Carousel/Slider**: Swiper.js integration for image galleries
- **🎛️ Bootstrap 5**: Complete component library and grid system
- **⚡ Performance Optimized**: Lightweight and fast-loading
- **♿ Accessibility Ready**: WCAG compliant with keyboard navigation
- **🛠️ Developer Friendly**: Well-organized SCSS architecture

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **SCSS/CSS3** - Organized styling with variables and mixins
- **JavaScript (ES6+)** - Modern JavaScript features
- **jQuery** - DOM manipulation and event handling
- **Bootstrap 5** - Responsive framework
- **GSAP** - High-performance animations
- **Swiper.js** - Touch-enabled carousel
- **Font Awesome** - Icon library
- **Google Fonts** - Typography (Inter)

## 🚀 Quick Start

### 1. Download/Clone

```bash
git clone <repository-url>
cd html-starter-pack
```

### 2. Install Dependencies (Optional - for SCSS compilation)

```bash
npm install
```

### 3. Open in Browser

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

### 4. Start Developing

The starter pack is ready to use! Customize the content, colors, and components as needed.

## 📁 Project Structure

```
html-starter-pack/
├── index.html                  # Main HTML file
├── assets/
│   ├── css/
│   │   └── main.css           # Compiled CSS
│   ├── scss/
│   │   ├── main.scss          # Main SCSS entry point
│   │   ├── _variables.scss    # Color themes & configuration
│   │   ├── _mixins.scss       # Responsive mixins & utilities
│   │   ├── _themes.scss       # Theme system & CSS custom properties
│   │   └── _components.scss   # Component styles
│   └── js/
│       └── main.js            # Main JavaScript file
├── package.json               # Dependencies for SCSS compilation
└── README.md                  # This file
```

## 🎨 Theme System

### Available Themes

1. **Default** - Purple/Indigo gradient
2. **Blue** - Blue gradient theme
3. **Green** - Green nature theme
4. **Purple** - Rich purple theme
5. **Dark** - Dark mode theme

### Switching Themes

Themes can be changed via:
- **UI**: Click the theme switcher in the top-right corner
- **JavaScript**: `window.starterPack.theme.setTheme('blue')`
- **CSS**: Add `data-theme="blue"` to the body element

### Creating Custom Themes

1. Add your theme to `$themes` map in `_variables.scss`:

```scss
$themes: (
  // ... existing themes
  custom: (
    primary: #ff6b6b,
    secondary: #4ecdc4,
    // ... other color properties
  )
);
```

2. Add theme preview in `_themes.scss`:

```scss
.theme-preview--custom {
  background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
}
```

3. Add theme option in HTML:

```html
<button class="theme-option" data-theme="custom">
  <span class="theme-preview theme-preview--custom"></span>
</button>
```

## 📱 Responsive Breakpoints

### Breakpoint Values

- **Mobile**: `< 576px`
- **Mobile Large**: `576px - 767px`
- **Tablet**: `768px - 991px`
- **Laptop**: `992px - 1199px`
- **Desktop**: `1200px - 1399px`
- **Large Desktop**: `≥ 1400px`

### SCSS Mixins

```scss
// Mobile-first approach
@include mobile-up { /* styles for mobile and up */ }
@include tablet-up { /* styles for tablet and up */ }
@include laptop-up { /* styles for laptop and up */ }
@include desktop-up { /* styles for desktop and up */ }

// Desktop-first approach
@include mobile-down { /* styles for mobile and down */ }
@include tablet-down { /* styles for tablet and down */ }

// Range queries
@include mobile-only { /* styles for mobile only */ }
@include tablet-only { /* styles for tablet only */ }
```

## 🎬 Animation System

### GSAP Animations

Pre-built animation classes:
- `.fade-in` - Fade in on scroll
- `.slide-up` - Slide up from bottom
- `.slide-left` - Slide in from right
- `.slide-right` - Slide in from left
- `.scale-in` - Scale up from center
- `.rotate-in` - Rotate and scale in

### Custom Animations

```javascript
// Basic GSAP animation
gsap.from('.my-element', {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: 'power3.out'
});

// Scroll-triggered animation
gsap.from('.my-element', {
  y: 50,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: '.my-element',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  }
});
```

## 🎠 Carousel/Slider Setup

### Basic Swiper Configuration

```html
<div class="swiper my-swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide">Slide 1</div>
    <div class="swiper-slide">Slide 2</div>
    <div class="swiper-slide">Slide 3</div>
  </div>
  <div class="swiper-pagination"></div>
  <div class="swiper-button-next"></div>
  <div class="swiper-button-prev"></div>
</div>
```

```javascript
const swiper = new Swiper('.my-swiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 3000,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});
```

## 🛠️ Development Workflow

### SCSS Compilation

```bash
# Compile SCSS to CSS
npm run build:css

# Watch for changes (if you set up the script)
npm run watch:css
```

### Manual SCSS Compilation

```bash
# One-time compilation
npx sass assets/scss/main.scss assets/css/main.css

# Watch for changes
npx sass --watch assets/scss/main.scss:assets/css/main.css
```

### Package.json Scripts (Add these to your package.json)

```json
{
  "scripts": {
    "build:css": "sass assets/scss/main.scss assets/css/main.css --style compressed",
    "watch:css": "sass --watch assets/scss/main.scss:assets/css/main.css",
    "dev": "npm run watch:css"
  }
}
```

## 🎯 Customization Guide

### Colors & Themes

1. **Modify existing themes**: Edit the `$themes` map in `_variables.scss`
2. **Add new themes**: Follow the pattern in the theme system section
3. **Override CSS custom properties**: Use CSS to override specific colors

### Typography

```scss
// In _variables.scss
$font-family-primary: 'Your Font', sans-serif;

// Font sizes (responsive)
$font-sizes: (
  xs: 0.75rem,
  sm: 0.875rem,
  // ... customize as needed
);
```

### Spacing & Layout

```scss
// Customize spacing scale
$spacers: (
  0: 0,
  1: 0.25rem,
  // ... customize as needed
);

// Breakpoints
$mobile: 480px;
$tablet: 768px;
// ... customize as needed
```

### Components

1. **Modify existing components**: Edit styles in `_components.scss`
2. **Add new components**: Create new sections in `_components.scss`
3. **Override Bootstrap**: Use SCSS variables or write custom styles

## 📋 Component Examples

### Custom Button

```html
<button class="btn btn-theme">Theme Button</button>
<button class="btn btn-gradient">Gradient Button</button>
```

### Feature Card

```html
<div class="feature-card">
  <div class="feature-icon">
    <i class="fas fa-star"></i>
  </div>
  <h3>Feature Title</h3>
  <p>Feature description goes here.</p>
</div>
```

### Form with Validation

```html
<form class="contact-form">
  <div class="mb-3">
    <label for="email" class="form-label">Email</label>
    <input type="email" class="form-control form-control-theme" id="email" required>
  </div>
  <button type="submit" class="btn btn-theme">Submit</button>
</form>
```

## ⚡ Performance Tips

1. **Image Optimization**: Use WebP format when possible
2. **Lazy Loading**: Add `loading="lazy"` to images
3. **Critical CSS**: Consider inlining critical CSS
4. **Font Loading**: Use `font-display: swap` for better performance
5. **JavaScript**: Load non-critical scripts with `defer` or `async`

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **ARIA Labels**: Proper ARIA attributes for screen readers
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Indicators**: Visible focus states for all focusable elements
- **Reduced Motion**: Respects `prefers-reduced-motion` setting

## 🐛 Troubleshooting

### Common Issues

1. **SCSS not compiling**: Ensure you have Sass installed (`npm install -g sass`)
2. **Animations not working**: Check if GSAP scripts are loaded
3. **Carousel not working**: Verify Swiper.js is loaded
4. **Themes not switching**: Check JavaScript console for errors

### Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **CSS Grid**: For layout components
- **CSS Custom Properties**: For theme system
- **ES6+**: For JavaScript features

## 📦 Deployment

### Static Hosting

The starter pack works with any static hosting provider:
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS S3

### Build for Production

1. **Minimize CSS**: Use `--style compressed` flag with Sass
2. **Optimize Images**: Compress and convert to modern formats
3. **Bundle JavaScript**: Consider using a bundler for larger projects
4. **Add Service Worker**: For PWA features (template included)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Bootstrap Team** - For the amazing CSS framework
- **GSAP Team** - For the powerful animation library
- **Swiper.js Team** - For the touch-enabled carousel
- **Font Awesome** - For the icon library
- **Google Fonts** - For the typography

---

## 🚀 Quick Commands Cheat Sheet

```bash
# Start development
npm run watch:css

# Build for production
npm run build:css

# Serve locally
python -m http.server 8000

# Update theme via console
window.starterPack.theme.setTheme('blue')

# Access managers in console
window.starterPack.navigation
window.starterPack.animations
window.starterPack.carousel
```

Happy coding! 🎉