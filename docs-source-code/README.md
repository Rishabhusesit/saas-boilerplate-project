# 🚀 SaasPilot - All-in-One SaaS Boilerplate

> **Build your SaaS and launch in a day** with this comprehensive, production-ready boilerplate

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-green)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4.1-38B2AC)](https://tailwindcss.com/)

## ✨ What is SaasPilot?

SaasPilot is a battle-tested, all-in-one SaaS boilerplate that comes pre-equipped with all the essential features you need to get started right away. Built with modern technologies and best practices, it's designed to help developers rapidly build and launch SaaS applications.

## 🎯 Built-in Features

### 🔐 Authentication

- **Google OAuth** integration for seamless social login
- **Email & Password** authentication with secure credential handling
- **Email verification** system (optional)
- Built with NextAuth.js for robust security

### 💳 Payments & Subscriptions

- **Stripe integration** for subscription management
- **Checkout experience** with customizable plans
- **Webhook handling** for real-time payment updates
- **Customer portal** integration

### 🗄️ Database & ORM

- **MongoDB** database with **Prisma ORM**
- **Type-safe** database operations
- **Automatic migrations** and schema management
- **Optimized queries** and relationships

### 📧 Email System

- **Transactional emails** via Resend
- **Customizable React templates**
- **Email verification** flows
- **Professional email delivery**

### ☁️ File Storage

- **AWS S3 integration** for effortless file and image storage
- **Secure uploads** with proper validation
- **CDN-ready** file serving
- **Scalable storage** solution

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB database
- Stripe account (for payments)
- AWS S3 bucket (for file storage)
- Resend account (for emails)

### 1. Clone the Repository

```bash
git clone https://github.com/nabedkhan/saas-pilot.git
cd saas-pilot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Copy the example environment file and configure your services:

```bash
cp .env.example .env
```

Configure the following variables in your `.env` file:

```env
# App Configuration
AUTH_URL="http://localhost:3000"
AUTH_SECRET="" # Generate at https://auth-secret-gen.vercel.app/

# Database
DATABASE_URL=""

# Authentication
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

# Email Service
AUTH_RESEND_KEY=""

# AWS S3 Storage
AWS_S3_REGION=""
AWS_S3_BUCKET_NAME=""
AWS_S3_ACCESS_KEY=""
AWS_S3_SECRET_KEY=""

# Stripe Payments
STRIPE_SECRET_KEY=""
STRIPE_PUBLIC_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

### 4. Database Setup

```bash
npm run db:generate  # Generate Prisma migrations
npm run db:push      # Apply changes to database
```

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app in action!

## 🏗️ Project Structure

```
├── prisma/                  # Prisma schema and migrations
├── public/                  # Static assets
├── src/                     # Source code
│   ├── actions/             # Server Actions for data mutations
│   ├── app/                 # Next.js App Router
│   │   ├── (auth)/          # Authentication pages
│   │   ├── (main)/          # Main application pages
│   │   ├── api/             # API routes
│   │   ├── dashboard/       # Dashboard pages
│   ├── components/          # React components
│   │   ├── forms/           # Form components
│   │   ├── sections/        # Page sections
│   │   ├── ui/              # UI components (shadcn/ui)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript definitions
├── middleware.ts            # Next.js middleware
├── config.ts                # App configuration
```

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Prisma](https://www.prisma.io/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Payments**: [Stripe](https://stripe.com/)
- **Emails**: [Resend](https://resend.com/)
- **Storage**: [AWS S3](https://aws.amazon.com/s3/)
- **Deployment**: [Vercel](https://vercel.com/) ready

## 📚 Documentation

Comprehensive documentation is available at [docs.saaspilot.com](https://docs.saaspilot.com) covering:

- [Authentication Setup](/docs/auth/)
- [Payment Integration](/docs/payment/)
- [Database Management](/docs/database/)
- [Email Configuration](/docs/emails/)
- [File Storage](/docs/storage/)
- [Deployment Guide](/docs/deploy/)
- [Project Structure](/docs/structure/)

## 🚀 Deployment

### Vercel (Recommended)

SaasPilot is optimized for Vercel deployment:

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy with one click

See our [Vercel deployment guide](/docs/deploy/vercel.md) for detailed instructions.

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Authentication by [NextAuth.js](https://next-auth.js.org/)
- Database management with [Prisma](https://www.prisma.io/)

## 📞 Support

- **Documentation**: [docs.saaspilot.com](https://docs.saaspilot.com)
- **Issues**: [GitHub Issues](https://github.com/nabedkhan/saas-pilot/issues)
- **Discussions**: [GitHub Discussions](https://github.com/nabedkhan/saas-pilot/discussions)
- **Email**: support@saaspilot.com

---

**Made with ❤️ by the SaasPilot team**

_Ready to build your next SaaS? [Get started today!](https://github.com/nabedkhan/saas-pilot)_
