# Chelmark Staffing Ltd - Recruitment Website

Professional recruitment agency website for Chelmark Staffing Ltd, specializing in six key sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology.

## 🚀 Features

- **15 Job Listings** across multiple sectors with detailed descriptions
- **Job Application System** with CV upload and EmailJS integration
- **Contact Forms** for candidates and employers
- **Sector Pages** showcasing specialized recruitment services
- **Responsive Design** optimized for all devices
- **CAPTCHA Protection** on all forms
- **Email Notifications** to recruitment team with candidate details

## 📋 Tech Stack

### Frontend
- **React 19** with TypeScript
- **Tailwind CSS 4** for styling
- **Wouter** for client-side routing
- **shadcn/ui** component library
- **Lucide Icons** for iconography
- **React Hook Form** for form handling
- **Sonner** for toast notifications

### Backend
- **Node.js** with Express
- **tRPC** for type-safe API
- **PostgreSQL** database (Neon)
- **Drizzle ORM** for database operations
- **EmailJS** for email delivery

### Development Tools
- **Vite** for fast development
- **TypeScript** for type safety
- **ESLint** for code quality
- **pnpm** for package management

## 🛠️ Installation

### Prerequisites
- Node.js 22.x or higher
- pnpm 9.x or higher
- PostgreSQL database (or Neon account)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/chelmark-staffing.git
   cd chelmark-staffing
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory with the following variables:
   
   ```env
   # Database
   DATABASE_URL=your_postgresql_connection_string
   
   # JWT Secret
   JWT_SECRET=your_random_secret_key
   
   # OAuth (if using Manus OAuth)
   OAUTH_SERVER_URL=https://api.manus.im
   OWNER_OPEN_ID=your_owner_open_id
   
   # Frontend Environment Variables
   VITE_APP_TITLE=Chelmark Staffing Ltd
   VITE_APP_ID=chelmark-staffing
   ```

4. **Set up EmailJS**
   
   - Create an account at [EmailJS](https://www.emailjs.com/)
   - Create an email service
   - Create an email template with the following configuration:
     - **Subject**: `{{subject}}`
     - **Content**: `{{message}}`
   - Update `client/src/lib/emailService.ts` with your EmailJS credentials:
     ```typescript
     const EMAILJS_PUBLIC_KEY = 'your_public_key';
     const EMAILJS_SERVICE_ID = 'your_service_id';
     const EMAILJS_TEMPLATE_ID = 'your_template_id';
     ```

5. **Run database migrations**
   ```bash
   pnpm db:push
   ```

6. **Start the development server**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
chelmark-staffing/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   └── src/
│       ├── components/    # Reusable UI components
│       ├── contexts/      # React contexts
│       ├── hooks/         # Custom React hooks
│       ├── lib/           # Utility functions and services
│       ├── pages/         # Page components
│       ├── App.tsx        # Main app component with routing
│       └── main.tsx       # Entry point
├── server/                # Backend Node.js application
│   ├── _core/            # Core server functionality
│   └── routers.ts        # tRPC routers
├── shared/               # Shared types and constants
└── package.json          # Project dependencies
```

## 🎯 Available Jobs

The website features 15 job listings across different sectors:

### Care Sector (2 jobs)
- Support Worker - Residential Care
- Housekeeper - Hotel & Care Facilities

### Education Sector (6 jobs)
- Teaching Assistant - Primary School
- Early Years Practitioner - Nursery & Reception
- SEN Teacher - Special Educational Needs
- Higher-Level Teaching Assistant (HLTA)
- School Administrator - Primary/Secondary
- Secondary School Teacher - All Subjects

### Facilities Management (2 jobs)
- Facilities Manager - Commercial Buildings
- Maintenance Technician - Multi-Site

### Security Sector (2 jobs)
- Security Officer - Site Supervisor
- Door Supervisor - Licensed Venues

### Hospitality Sector (3 jobs)
- Chef de Partie - Fine Dining
- Waiting Staff - Restaurant & Events
- Food Runner - High-Volume Restaurant

## 📧 Email Configuration

The application uses EmailJS to send job applications to the recruitment team. When a candidate submits an application, an email is sent to `info@chelmark.co.uk` with:

- Candidate details (name, email, phone)
- Position applied for
- Relevant experience
- Cover letter (if provided)
- CV as email attachment

**Important**: No confirmation email is sent to candidates. The recruitment team will contact candidates directly.

## 🚀 Deployment

### Option 1: Manus Platform (Recommended)
1. Click the "Publish" button in the Manus UI
2. Your site will be deployed with both frontend and backend
3. Custom domain support available

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Configure environment variables in Vercel dashboard
4. Deploy with `vercel --prod`

**Note**: Do NOT deploy to Netlify as it cannot run the backend server required for EmailJS functionality.

## 🔒 Environment Variables

Required environment variables for production:

```env
DATABASE_URL=              # PostgreSQL connection string
JWT_SECRET=                # Random secret for JWT tokens
OAUTH_SERVER_URL=          # OAuth server URL (if using)
OWNER_OPEN_ID=            # Owner OpenID (if using)
VITE_APP_TITLE=           # Application title
VITE_APP_ID=              # Application ID
```

## 📝 License

© 2025 Chelmark Staffing Ltd. All rights reserved.

## 🤝 Support

For support or inquiries:
- **Phone**: 0121 269 0130
- **Email**: info@chelmark.co.uk
- **Website**: [chelmark.co.uk](https://chelmark.co.uk)

## 🔧 Development

### Running Tests
```bash
pnpm test
```

### Building for Production
```bash
pnpm build
```

### Database Commands
```bash
pnpm db:push      # Push schema changes to database
pnpm db:studio    # Open Drizzle Studio for database management
```

## 📌 Important Notes

1. **EmailJS Template**: Ensure your EmailJS template is configured to display only `{{message}}` in the content area to show complete candidate details.

2. **CAPTCHA**: The application uses hCaptcha for form protection. Update the site key in the code if needed.

3. **CV Handling**: CVs are sent as base64-encoded email attachments via EmailJS. No cloud storage is used.

4. **No Candidate Confirmations**: Candidates do not receive confirmation emails. Recruitment team contacts them directly.

---

Built with ❤️ by Manus AI
