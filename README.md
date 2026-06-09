# Mailcraft - Email Template Builder

Create beautiful, responsive email templates with our drag-and-drop editor. No coding required.

## Features

- 🎨 Drag & Drop Editor - Build stunning emails without code
- 📱 Mobile Responsive - Perfect on all devices
- 🎯 100+ Pre-built Templates - Start building in seconds
- 👁️ Real-time Preview - See exactly how your email looks
- 🔗 Easy Integrations - Works with Mailchimp, ConvertKit, and more
- 🔒 Secure & Reliable - Bank-level security for your templates

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Clone this repository
```bash
git clone https://github.com/luqmansultan100/mailcraft.git
cd mailcraft
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Language:** JavaScript/React

## Project Structure

```
mailcraft/
├── app/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── Features.js
│   ├── Pricing.js
│   ├── FAQs.js
│   ├── CTA.js
│   └── Footer.js
├── package.json
├── tailwind.config.js
└── README.md
```

## Customization

### Change Colors

Edit `tailwind.config.js` to customize the green color scheme:

```javascript
colors: {
  primary: {
    // Update these hex values
    600: '#YOUR_COLOR_HERE',
    // ...
  },
}
```

### Add More Sections

Create new components in the `components/` folder and import them in `app/page.js`.

### Update Content

Edit the feature descriptions, pricing, and FAQ answers directly in the component files.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Click Deploy

### Deploy to Other Platforms

The site can be deployed to any platform that supports Node.js:
- Netlify
- Heroku
- AWS Amplify
- DigitalOcean
- And more...

## Contributing

Contributions are welcome! Feel free to open issues and submit pull requests.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues, please open a GitHub issue or contact us at support@mailcraft.com

---

**Made with ❤️ for email creators**
