# New Hope Software Solutions - Business Website

A professional, responsive business website for **New Hope Software Solutions**, a leading software development company in Tanzania specializing in web applications, mobile apps, ERP solutions, IT infrastructure, and professional design services.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Pages](#pages)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [Contact](#contact)

## 📌 Overview

New Hope Software Solutions website serves as a professional digital presence showcasing:
- **Company Profile**: Learn about New Hope's expertise and specializations
- **Service Offerings**: Comprehensive details on web development, mobile apps, ERP systems, and more
- **Professional Design**: Modern, responsive interface with elegant gold and black color scheme
- **Interactive Features**: Image carousel, modal profiles, mobile-responsive navigation

**Location**: Kariakoo, Dar es Salaam, Tanzania  
**Phone**: +255 769 147 716

## ✨ Features

### 🎨 Visual Design
- **Elegant Color Scheme**: Gold (#D4AF37), black, white, and gray palette
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in effects, sliding transitions, and scroll animations
- **Professional Typography**: Uses Inter font family for clean, modern appearance

### 🔄 Interactive Elements
- **Hero Image Carousel**: Automatic rotating background images with manual navigation
- **Logo Profile Modal**: Click logo to view detailed company information
- **Mobile Navigation Menu**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Entire website features smooth scroll behavior
- **Navigation Indicators**: Dot indicators for carousel navigation

### 📱 Responsive Design
- Optimized for all screen sizes
- Mobile-first navigation with hamburger menu
- Flexible grid layouts
- Touch-friendly interactive elements

## 📁 Project Structure

```
New Hope Business Website/
├── index.html              # Home page with hero carousel
├── about.html              # Company story and mission
├── services.html           # Detailed service offerings
├── contact.html            # Contact form and information
├── styles.css              # Global styling and responsiveness
├── script.js               # Core functionality and interactivity
├── README.md               # This file
└── photo_store/            # Image assets directory
    ├── new_hope_logo.jpeg
    ├── home.jpeg
    ├── home_1.jpeg through home_6.jpeg
    ├── IT_infrastructure.jfif
    └── mobile_app.html
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS variables, Flexbox, and Grid
- **JavaScript (Vanilla)**: Interactive features without external dependencies
- **Google Fonts**: Inter font family for typography
- **Responsive Design**: Mobile-first approach with flexible layouts

## 🚀 Getting Started

### Installation
1. Clone or download the project folder
2. Ensure all image files are present in the `photo_store/` directory
3. Open `index.html` in your web browser

### No Build Process Required
This is a static HTML/CSS/JavaScript website with no build tools or dependencies:
- Simply open `index.html` directly in a browser
- All files work locally without a server
- Or deploy to any web host that serves static files

### File Paths
- Images must be in the `photo_store/` folder
- CSS and JavaScript links are relative paths
- Ensure folder structure remains intact

## 📄 Pages

### Home (`index.html`)
- Hero section with image carousel
- Company value proposition
- Call-to-action buttons
- Service highlights
- Professional branding

### About (`about.html`)
- Company mission and vision
- Team information
- Company specializations
- Contact details
- Professional profile

### Services (`services.html`)
- Web Application Development
- Mobile Apps (iOS & Android)
- Business Systems & ERP Solutions
- IT Solutions & Infrastructure
- Graphics & Branding Design
- System Maintenance & Support

### Contact (`contact.html`)
- Contact form for inquiries
- Contact information
- Location details
- Phone and email
- Social media links (if configured)

## 🎯 Key JavaScript Functionality

### Background Image Carousel
- 7 hero background images with automatic rotation
- Manual navigation with previous/next buttons
- Smooth transition effects
- Visual indicators showing current image

### Logo Profile Modal
- Click logo to open company profile
- Detailed company information displayed
- Close button for easy dismissal
- Accessible with proper ARIA labels

### Mobile Menu
- Hamburger menu toggle
- Responsive navigation
- Works across all screen sizes

### Scroll Animations
- Fade-in effects on page load
- Smooth scrolling behavior
- Enhanced user experience

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --gold: #D4AF37;           /* Primary accent color */
    --gold-dark: #B8962E;      /* Darker gold */
    --gold-light: #F4E5B2;     /* Lighter gold */
    --black: #0F0F0F;          /* Primary text */
    --gray-dark: #333333;      /* Secondary text */
    --gray-light: #F4F4F4;     /* Light backgrounds */
    --white: #FFFFFF;          /* Contrast backgrounds */
}
```

### Image Carousel
Modify hero images in `script.js`:
```javascript
const images = [
    'photo_store/home.jpeg',
    'photo_store/home_1.jpeg',
    // Add or remove image paths
];
```

### Company Information
Update company details in the logo modal section within each HTML file:
- Company name
- Phone number
- Services list
- Location

### Typography
All font sizes and weights are defined in `styles.css` for consistent, easy updates.

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)
- IE 11+ (with vendor prefixes)

## 📝 Code Comments

- `script.js` includes detailed comments for all major functions
- CSS uses well-organized sections for easy navigation
- HTML includes semantic tags and ARIA labels for accessibility

## 🔗 Navigation

- **Logo**: Clickable for company profile modal
- **Nav Links**: Home, About, Services, Contact
- **Hero Buttons**: "Explore Services" and "Schedule Demo"
- **Smooth Navigation**: All links include smooth scroll behavior

## 📱 Responsive Breakpoints

The website responds to these breakpoints:
- **Desktop**: 1200px+ (full width container)
- **Tablet**: 768px - 1199px (adjusted padding and font sizes)
- **Mobile**: Below 768px (single column, mobile menu enabled)

## 🛡️ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Proper alt text for images
- Color contrast compliance

## 📞 Contact Information

**New Hope Software Solutions**
- **Location**: Kariakoo, Dar es Salaam, Tanzania
- **Phone**: +255 769 147 716
- **Specializations**: Web Apps, Mobile Apps, ERP Solutions, IT Infrastructure, Graphics & Design

## 📄 License

This project is proprietary to New Hope Software Solutions.

## 📅 Version

Current Version: 1.0

---

**Built with ❤️ for modern businesses in Africa**
