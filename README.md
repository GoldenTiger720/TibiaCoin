<div align="center">
  <img src="public/omg.png" alt="TibiaCoin Hero Banner" width="100%" />
  
  <h1 align="center">TibiaCoin - Premium Tibia Coins Marketplace</h1>
  
  <p align="center">
    <strong>A modern web application for purchasing Tibia game coins with instant delivery, secure payments, and competitive pricing.</strong>
  </p>
  
  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#installation">Installation</a> •
    <a href="#usage">Usage</a> •
    <a href="#deployment">Deployment</a>
  </p>
  
  <br />
  
  <p align="center">
    <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-5.4.19-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

<br />

## 🚀 Features

<div align="center">
  <table>
    <tr>
      <td align="center" width="33%">
        <img src="https://img.icons8.com/fluency/96/000000/shield.png" width="64" height="64" alt="Secure"/>
        <br />
        <strong>100% Secure</strong>
        <br />
        <sub>Multiple payment methods with encrypted transactions</sub>
      </td>
      <td align="center" width="33%">
        <img src="https://img.icons8.com/fluency/96/000000/lightning-bolt.png" width="64" height="64" alt="Instant"/>
        <br />
        <strong>Instant Delivery</strong>
        <br />
        <sub>Get your Tibia coins immediately after purchase</sub>
      </td>
      <td align="center" width="33%">
        <img src="https://img.icons8.com/fluency/96/000000/clock.png" width="64" height="64" alt="Support"/>
        <br />
        <strong>24/7 Support</strong>
        <br />
        <sub>Round-the-clock customer assistance</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="33%">
        <img src="https://img.icons8.com/fluency/96/000000/coins.png" width="64" height="64" alt="Pricing"/>
        <br />
        <strong>Best Prices</strong>
        <br />
        <sub>Competitive pricing with regular discounts</sub>
      </td>
      <td align="center" width="33%">
        <img src="https://img.icons8.com/fluency/96/000000/dashboard.png" width="64" height="64" alt="Dashboard"/>
        <br />
        <strong>User Dashboard</strong>
        <br />
        <sub>Track orders and manage your account</sub>
      </td>
      <td align="center" width="33%">
        <img src="https://img.icons8.com/fluency/96/000000/smartphone-tablet.png" width="64" height="64" alt="Responsive"/>
        <br />
        <strong>Responsive Design</strong>
        <br />
        <sub>Works perfectly on all devices</sub>
      </td>
    </tr>
  </table>
</div>

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS with shadcn/ui components
- **Routing:** React Router v6
- **State Management:** React Query (TanStack Query)
- **Form Handling:** React Hook Form with Zod validation
- **UI Components:** Radix UI primitives
- **Icons:** Lucide React

## ⚡ Quick Start

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd TibiaCoin

# Install dependencies
npm install

# Start development server
npm run dev
```

<p align="center">
  <strong>🎉 That's it! Visit <a href="http://localhost:5173">http://localhost:5173</a> to see your app.</strong>
</p>

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Detailed Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TibiaCoin
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup** (if needed)
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

## 🏗️ Project Structure

```
TibiaCoin/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── ui/         # shadcn/ui components
│   │   └── ...         # Feature components
│   ├── pages/          # Route pages
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── App.tsx         # Main application component
│   └── main.tsx        # Application entry point
├── index.html          # HTML template
├── package.json        # Project dependencies
├── vite.config.ts      # Vite configuration
├── tailwind.config.ts  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 Pages

- **Home** (`/`) - Landing page with hero, features, and testimonials
- **Buy Coins** (`/buy-coins`) - Main coin purchase page
- **View Packages** (`/packages`) - Browse available coin packages
- **My Orders** (`/my-orders`) - User order history
- **Account Settings** (`/account-settings`) - User profile management
- **Admin Panel** (`/admin`) - Administrative dashboard

## 🔐 Authentication

The app includes a complete authentication system with:
- User registration and login
- Protected routes
- Admin authentication
- Session management

## 💳 Coin Packages

<div align="center">
  <table>
    <tr>
      <td align="center" style="padding: 20px;">
        <h3>🥉 Starter Pack</h3>
        <img src="https://img.icons8.com/emoji/48/000000/coin-emoji.png" alt="Coins" />
        <br />
        <strong>100 Coins</strong>
        <br />
        <code>$9.99</code>
        <br />
        <sub><del>$12.99</del> • 23% OFF</sub>
      </td>
      <td align="center" style="padding: 20px; border: 2px solid gold;">
        <h3>🥇 Popular Pack</h3>
        <img src="https://img.icons8.com/emoji/48/000000/coin-emoji.png" alt="Coins" />
        <br />
        <strong>500 Coins</strong>
        <br />
        <code>$39.99</code>
        <br />
        <sub><del>$59.99</del> • 33% OFF</sub>
        <br />
        <strong>⭐ MOST POPULAR</strong>
      </td>
      <td align="center" style="padding: 20px;">
        <h3>🥈 Premium Pack</h3>
        <img src="https://img.icons8.com/emoji/48/000000/coin-emoji.png" alt="Coins" />
        <br />
        <strong>1000 Coins</strong>
        <br />
        <code>$74.99</code>
        <br />
        <sub><del>$119.99</del> • 37% OFF</sub>
      </td>
    </tr>
  </table>
</div>

<p align="center">
  <strong>✅ All packages include instant delivery and secure payment processing</strong>
</p>

## 🎨 UI Components

The project uses a comprehensive set of UI components from shadcn/ui:
- Forms with validation
- Modals and dialogs
- Cards and layouts
- Tables and data display
- Navigation components
- Feedback components (toasts, alerts)

## 🔧 Configuration

- **Vite Config** - Development server and build settings
- **Tailwind Config** - Custom theme and styling
- **TypeScript Config** - Type checking and compilation
- **ESLint Config** - Code quality and style rules

## 📸 Screenshots

<div align="center">
  <img src="public/omg.png" alt="TibiaCoin Interface" width="80%" />
  <p><em>Clean and modern interface with instant coin delivery</em></p>
</div>

## 🚀 Deployment

### Production Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

### Deployment Options

<table>
  <tr>
    <td align="center">
      <img src="https://img.icons8.com/color/48/000000/amazon-web-services.png" alt="AWS"/>
      <br />
      <strong>AWS S3</strong>
    </td>
    <td align="center">
      <img src="https://img.icons8.com/color/48/000000/google-cloud.png" alt="GCP"/>
      <br />
      <strong>Google Cloud</strong>
    </td>
    <td align="center">
      <img src="https://img.icons8.com/fluency/48/000000/azure-1.png" alt="Azure"/>
      <br />
      <strong>Azure</strong>
    </td>
    <td align="center">
      <img src="https://img.icons8.com/color/48/000000/firebase.png" alt="Firebase"/>
      <br />
      <strong>Firebase</strong>
    </td>
  </tr>
</table>

The build output will be in the `dist` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software. All rights reserved.

## 📞 Support

<div align="center">
  <table>
    <tr>
      <td align="center">
        <a href="mailto:support@tibiacoin.com">
          <img src="https://img.icons8.com/fluency/48/000000/email-open.png" alt="Email"/>
          <br />
          <strong>Email Support</strong>
        </a>
      </td>
      <td align="center">
        <a href="#">
          <img src="https://img.icons8.com/fluency/48/000000/discord-logo.png" alt="Discord"/>
          <br />
          <strong>Discord Community</strong>
        </a>
      </td>
      <td align="center">
        <a href="#">
          <img src="https://img.icons8.com/fluency/48/000000/help.png" alt="Help"/>
          <br />
          <strong>Help Center</strong>
        </a>
      </td>
    </tr>
  </table>
</div>

---

<div align="center">
  <p>
    <strong>Made with ❤️ by the TibiaCoin Team</strong>
  </p>
  <p>
    <a href="#"><img src="https://img.shields.io/badge/version-1.0.0-blue.svg?style=flat-square" alt="Version"></a>
    <a href="#"><img src="https://img.shields.io/badge/status-active-success.svg?style=flat-square" alt="Status"></a>
    <a href="#"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square" alt="PRs Welcome"></a>
  </p>
</div>