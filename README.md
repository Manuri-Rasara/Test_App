# Asset Tracker Web App

A modern, professional frontend-only Asset Tracker Web App built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components. Features a Microsoft Fluent-style interface with navy and orange brand colors.

## 🚀 Features

### Core Features
- **Asset Management**: Complete asset tracking with search, filter, and sort capabilities
- **Asset Details Modal**: Comprehensive asset information with editable fields
- **Remote Desktop Interface**: Mock remote desktop connection UI
- **Team Chat**: Real-time-style chat interface with file sharing
- **Activity Logs**: Complete audit trail of system activities
- **User Management**: Role-based user management system

### UI/UX Features
- **Modern Design**: Microsoft Fluent-style interface with soft neutrals
- **Dark/Light Theme**: Toggle between light and dark modes
- **Responsive Design**: Mobile-first approach with collapsible sidebar
- **Smooth Animations**: Framer Motion animations throughout
- **Professional Branding**: Navy (#0A2463) and orange (#E66300) color scheme

### Dashboard Features
- **Overview Cards**: Key metrics and statistics
- **Interactive Charts**: Asset status distribution and trends
- **Quick Actions**: Common tasks and shortcuts
- **Notifications**: Real-time alerts and updates

## 🎨 Design System

### Brand Colors
- **Primary**: #0A2463 (Navy)
- **Accent**: #E66300 (Orange)
- **Secondary**: #3B82F6 (Blue)
- **Success**: #22C55E (Green)
- **Warning**: #F59E0B (Yellow)
- **Error**: #EF4444 (Red)

### Typography
- **Font**: Inter (Google Fonts)
- **Fallback**: Segoe UI, system-ui, sans-serif

### Components
- **Border Radius**: 12px (rounded-xl)
- **Shadows**: Soft, subtle shadows
- **Spacing**: Consistent 4px grid system

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── login/             # Login page
│   ├── dashboard/         # Dashboard page
│   ├── assets/            # Asset management
│   ├── remote/            # Remote desktop
│   ├── chat/              # Team chat
│   ├── activity/          # Activity logs
│   ├── users/             # User management
│   └── settings/          # Settings
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   ├── dashboard/        # Dashboard components
│   ├── assets/           # Asset components
│   └── chat/             # Chat components
├── contexts/             # React contexts
├── data/                 # Mock data
├── types/                # TypeScript types
└── lib/                  # Utilities
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd asset-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages & Routes

- `/` - Redirects to login
- `/login` - Authentication page with Silent Login toggle
- `/dashboard` - Main dashboard with overview cards and charts
- `/assets` - Asset management with search, filter, and details modal
- `/remote` - Remote desktop interface (UI only)
- `/chat` - Team chat with file sharing capabilities
- `/activity` - Activity logs and audit trail
- `/users` - User management and role assignment
- `/settings` - User settings and preferences

## 🎯 Key Components

### Layout Components
- **MainLayout**: Main application layout with sidebar and topbar
- **Sidebar**: Navigation sidebar with role-based menu items
- **TopBar**: Top navigation with search, notifications, and theme toggle

### Dashboard Components
- **OverviewCards**: Key metrics and statistics
- **Charts**: Interactive charts using Recharts

### Asset Components
- **AssetTable**: Searchable and filterable asset table
- **AssetDetailsModal**: Comprehensive asset information modal

### Chat Components
- **ChatInterface**: Real-time chat interface with file sharing

## 🎨 Customization

### Theme Customization
The app uses CSS custom properties for theming. Modify the colors in `src/app/globals.css`:

```css
:root {
  --primary: #0A2463;
  --accent: #E66300;
  --secondary: #3B82F6;
  /* ... other colors */
}
```

### Component Customization
All components use Tailwind CSS classes and can be easily customized by modifying the className props.

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Components
1. Create component in appropriate directory
2. Export from index file if needed
3. Import and use in pages

### Adding New Pages
1. Create new directory in `src/app/`
2. Add `page.tsx` file
3. Update sidebar navigation if needed

## 📦 Dependencies

### Core Dependencies
- **next**: ^16.0.0
- **react**: ^19.2.0
- **typescript**: ^5
- **tailwindcss**: ^4

### UI Dependencies
- **@radix-ui/react-***: Radix UI primitives
- **class-variance-authority**: Component variants
- **clsx**: Class name utility
- **tailwind-merge**: Tailwind class merging

### Feature Dependencies
- **framer-motion**: Animations
- **recharts**: Charts
- **lucide-react**: Icons

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npx vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**