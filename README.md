# 🐱 MEOWDY.COM - Personal Profile Website

A stylish personal portfolio website featuring interactive games, a dynamic guestbook, and showcasing a passion for cats. Built with modern web technologies and a bold Neo-Brutalism design aesthetic.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Games](#games)
- [Technical Notes](#technical-notes)
- [Validation](#validation)

## ✨ Features

- **Personal Profile** - Elegant homepage with profile information and call-to-action
- **Cat Gallery** - Showcase of adorable feline companions
- **Interactive Arcade** - Three fun mini-games to engage visitors
- **Dynamic Guestbook** - Vue.js-powered guest interactions with Supabase backend
- **Background Music** - Toggle-able ambient audio for enhanced user experience
- **Resources Page** - Organized table of useful resources and references
- **Responsive Design** - Optimized for mobile, tablet, and desktop views
- **Modern UI** - Neo-Brutalism design with custom fonts and icons

## 📁 Project Structure

```
personal-profile-final/
├── index.html              # Main homepage
├── resources.html          # Resources reference page
├── style.css               # Global stylesheet
├── script.js               # Vue.js app & interactive logic
├── Images/                 # Profile and gallery images
├── Sound/                  # Audio files (background music, effects)
└── public/
    └── games/
        ├── cat_sea/        # "Cat on Sea" game
        ├── click_the_cat/  # "Catch the Cat" game
        └── simple_catch_cat/  # "Trap the Cat" game
```

## 🛠 Technologies

- **Frontend**: HTML5, CSS3 (Flexbox, Grid), JavaScript (ES6+)
- **Framework**: Vue.js 3
- **Backend**: Supabase (for guestbook persistence)
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Syne, Outfit)
- **Design Pattern**: Neo-Brutalism

## 🚀 Getting Started

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Explore the site and enjoy the games!

### Optional: Local Development

If you want to set up a local development environment:

```bash
# No build process required - this is a vanilla web project
# Simply open index.html directly in your browser
```

## 🎮 Games

### 1. Cat on Sea

Fun adventure where you help a cat collect food items while navigating obstacles.

### 2. Catch the Cat

Fast-paced clicker game - click as quickly as possible to catch the cat!

### 3. Trap the Cat

Strategic game where you need to prevent the cat from falling off the screen.

## 📝 Technical Notes

### Vue.js Directives

The `index.html` file uses Vue.js directives starting with `@`, `:`, and `v-` for dynamic functionality and state management. These are required for the interactive guestbook and music player features.

### Guestbook Backend Integration

The guestbook uses **Supabase** as the backend database, enabling:

- Persistent comment storage across sessions
- Multi-user comment visibility
- Mood and rating system
- Real-time data synchronization

### Responsive Design

The website utilizes modern CSS techniques (Flexbox, Grid, Media Queries) to ensure optimal display across all device sizes.

## ✅ Validation

### HTML Validation

The `index.html` file contains Vue.js directives that generate "false positive" validation errors in the W3C Validator. These are **expected and not issues** - they are framework-specific attributes required for reactivity and do not affect semantic HTML structure.

### CSS Validation

The `style.css` file passes validation through the W3C Jigsaw Validator. It employs modern CSS properties and best practices to maintain code quality while achieving the Neo-Brutalism design aesthetic.

## 📱 Browser Compatibility

Works best on:

- Chrome/Edge (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Highlights

- Bold typography using Syne font family
- Clean, minimalist color palette with high contrast
- Smooth animations and transitions
- Consistent spacing and alignment
- Accessibility-focused design patterns
