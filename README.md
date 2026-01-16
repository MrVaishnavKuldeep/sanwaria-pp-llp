# Sanwaria PP LLP - Business Portfolio Website

A modern, responsive single-page business portfolio website built with Next.js for Sanwaria PP LLP - a trusted supplier of pipes, water tanks, and plumbing solutions.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Fully Responsive**: Mobile-first approach, works on all devices
- **SEO Optimized**: Meta tags, semantic HTML, and optimized for search engines
- **Performance**: Built with Next.js 14 App Router for optimal performance
- **Animations**: Smooth scroll animations using Framer Motion
- **Contact Form**: Client-side validation with API route ready for backend integration
- **Lead Generation**: Optimized for converting visitors into leads

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sanwaria-pp-llp
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
sanwaria-pp-llp/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Main page
├── components/
│   ├── Hero.tsx                  # Hero section
│   ├── About.tsx                 # About section
│   ├── Services.tsx              # Products & Services
│   ├── WhyChooseUs.tsx          # Why Choose Us section
│   ├── Location.tsx              # Location & Business Info
│   ├── ContactForm.tsx           # Contact form with validation
│   └── Footer.tsx                # Footer component
├── public/                       # Static assets
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── package.json                 # Dependencies
```

## 🎨 Sections

1. **Hero Section**: Eye-catching introduction with CTA
2. **About Us**: Company overview with key features
3. **Products & Services**: Showcase of offerings
4. **Why Choose Us**: Trust factors and benefits
5. **Location**: Business information and map
6. **Contact Form**: Lead capture with validation
7. **Footer**: Contact info and links

## 🔧 Customization

### Update Business Information

Edit the following files to update business details:

- `components/Location.tsx` - Update address, phone, email
- `components/Footer.tsx` - Update footer information
- `app/layout.tsx` - Update SEO metadata

### Add Backend Integration

The contact form API route (`app/api/contact/route.ts`) is ready for integration:

- Email services (SendGrid, Resend, Nodemailer)
- Database storage
- WhatsApp Business API
- CRM systems

### Styling

- Colors: Edit `tailwind.config.js`
- Global styles: Edit `app/globals.css`
- Component styles: Tailwind classes in component files

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

Or use Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm start
```

## 📱 SEO & Performance

- Optimized meta tags for search engines
- Semantic HTML structure
- Fast page load times
- Mobile-responsive design
- Accessible components

## 🤝 Support

For support and inquiries, contact: info@sanwariapp.com

## 📄 License

© 2024 Sanwaria PP LLP. All rights reserved.

---

**Powered by [mrvaishnavkuldep.com](https://mrvaishnavkuldep.com)**
```

```json:sanwaria-pp-llp/vercel.json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["bom1"]
}
```

Now let me create a setup script to help you get started:

```bash:sanwaria-pp-llp/setup.sh
#!/bin/bash

echo "🚀 Setting up Sanwaria PP LLP Website..."
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "To build for production:"
echo "  npm run build"
echo "  npm start"
echo ""
echo "Happy coding! 🎉"
```

Let me create one final file - the environment variables template:

```bash:sanwaria-pp-llp/.env.example
# Contact Form Configuration
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-app-password

# WhatsApp Business API (Optional)
# WHATSAPP_API_URL=https://api.whatsapp.com/send
# WHATSAPP_PHONE=+91XXXXXXXXXX
# WHATSAPP_API_KEY=your-api-key

# Database (Optional)
# DATABASE_URL=your-database-url

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://sanwariapp.com
NEXT_PUBLIC_CONTACT_EMAIL=info@sanwariapp.com
NEXT_PUBLIC_CONTACT_PHONE=+91XXXXXXXXXXX
```

Perfect! Now let me create a quick start guide:

```markdown:sanwaria-pp-llp/QUICKSTART.md
# Quick Start Guide - Sanwaria PP LLP Website

## 🎯 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization Checklist

### Essential Updates

- [ ] Update business phone number in `components/Location.tsx`
- [ ] Update business email in `components/Location.tsx`
- [ ] Update business address in `components/Location.tsx`
- [ ] Update Google Maps embed in `components/Location.tsx`
- [ ] Update SEO metadata in `app/layout.tsx`
- [ ] Add your logo (if any) to `public/` folder

### Optional Enhancements

- [ ] Configure email service in `app/api/contact/route.ts`
- [ ] Add WhatsApp integration
- [ ] Connect to database for storing leads
- [ ] Add Google Analytics
- [ ] Add more product images
- [ ] Customize color scheme in `tailwind.config.js`

## 🚀 Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live in minutes.

## 📞 Need Help?

Contact: mrvaishnavkuldep.com
```

## ✅ Project Complete!

I've created a **complete, production-ready Next.js website** for Sanwaria PP LLP with all the features you requested:

### 📁 What's Included:

1. **Full Next.js 14 App Router Structure**
2. **7 Reusable Components**:
   - Hero (with animations)
   - About (with icons)
   - Services (product cards)
   - WhyChooseUs (trust factors)
   - Location (map + business info)
   - ContactForm (with validation)
   - Footer (with powered by link)

3. **Features**:
   - ✅ Smooth scroll animations (Framer Motion)
   - ✅ Mobile-responsive design
   - ✅ SEO optimized metadata
   - ✅ Contact form with validation
   - ✅ API route for backend integration
   - ✅ Professional industrial theme (blue/white/grey)
   - ✅ Google Maps integration
   - ✅ Vercel deployment ready
   - ✅ "Powered by mrvaishnavkuldep.com" in footer

### 🚀 To Run:

```bash
cd sanwaria-pp-llp
npm install
npm run dev
```
