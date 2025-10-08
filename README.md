# Pinos Roofing LLC - Demo Website

Professional roofing services website built with Next.js, featuring full roofing services: Installation, Repair, Replacement, Gutters & Metal Siding.

## 🚀 Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🎨 Theme Customization

### Change Brand Colors

Edit `app/globals.css` and modify the `:root` CSS variables:

\`\`\`css
:root {
  --brand-dark: #0A0807;
  --brand-light: #F8F6F5;
  --brand-accent1: #6D776A;
  --brand-accent2: #5E5C5B;
}
\`\`\`

### Replace Logo

1. Replace `/public/logo.png` with your logo
2. Update favicon in `/public` directory
3. Update logo reference in `components/navbar.tsx` if needed

## 📧 Email Integration

The contact form currently logs submissions to the console. To connect a real email provider:

1. Add your email service credentials to `.env.local`:
   \`\`\`
   SMTP_HOST=your-smtp-host
   SMTP_PORT=587
   SMTP_USER=your-email@domain.com
   SMTP_PASS=your-password
   \`\`\`

2. Update `app/api/contact/route.ts` to use your email service (Resend, SendGrid, Nodemailer, etc.)

Example with Resend:
\`\`\`typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: 'noreply@pinosroofing.com',
  to: 'info@pinosroofing.com',
  subject: `New Contact Form: ${validated.service}`,
  html: `<h2>New Contact Form Submission</h2>...`
})
\`\`\`

## 📱 Sections

- **Hero** (#home) - Full-screen video background with CTAs
- **Services** (#services) - Service cards with pricing
- **About** (#about) - Company info and stats
- **Gallery** (#gallery) - Masonry photo grid + before/after slider
- **Testimonials** (#testimonials) - Auto-playing carousel
- **Pricing** (#pricing) - Three-tier pricing table
- **Contact** (#contact) - Validated form + map embed

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## 📦 Deployment

### Vercel (Recommended)

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

Or connect your GitHub repo at [vercel.com](https://vercel.com).

### Other Platforms

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

## 🔧 Configuration

### Environment Variables

Create `.env.local`:
\`\`\`
# Contact Form
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

# Analytics (optional)
NEXT_PUBLIC_GA_ID=
\`\`\`

### SEO

Update metadata in `app/layout.tsx`:
- Site title
- Description
- OpenGraph images
- JSON-LD structured data (business info, hours, location)

### Google Maps

Update the map embed in `components/contact.tsx` with your actual business address coordinates.

## 📄 Data Files

Edit JSON files in `/data` directory:
- `services.json` - Service offerings
- `pricing.json` - Pricing tiers
- `testimonials.json` - Client testimonials

## 🎯 Performance Features

- Next.js Image Optimization
- Lazy loading for below-fold content
- Intersection Observer for scroll animations
- Optimized video background
- Responsive images with multiple sizes

## 📝 License

© 2025 Pinos Roofing LLC. All rights reserved.

## 🆘 Support

For technical support or questions:
- Email: dev@pinosroofing.com
- Phone: (970) 555-0100
