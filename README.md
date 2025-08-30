# Lendra AI - Private Money Real Estate Lending Platform

Lendra AI connects real estate investors with private money lenders through an AI-powered loan matching system.

## Features

- **Modern Frontend**: Professional React/Next.js interface
- **User Portal**: Account creation, login, and dashboard
- **Document Upload**: Drag & drop file uploads with AI analysis
- **Loan Applications**: Multi-step application process
- **AI Document Review**: Automated document analysis and package creation
- **Affiliate Network**: Connect with verified private money lenders

## Target Users

- Fix & Flip investors
- Multifamily developers
- Wholesale real estate investors

## Tech Stack

### Frontend
- Next.js 14 with TypeScript
- Tailwind CSS for styling
- Heroicons for icons
- React Hook Form for form handling
- React Dropzone for file uploads

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- Multer for file uploads
- PDF parsing for document analysis

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB
- npm or yarn

### Installation

1. **Install frontend dependencies:**
```bash
npm install
```

2. **Install backend dependencies:**
```bash
cd server
npm install
```

3. **Set up environment variables:**
```bash
cd server
cp .env.example .env
# Edit .env with your configuration
```

4. **Start MongoDB** (if running locally)

5. **Start the backend server:**
```bash
cd server
npm run dev
```

6. **Start the frontend:**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── apply/          # Loan application flow
│   │   ├── dashboard/      # User dashboard
│   │   ├── login/          # Authentication
│   │   └── register/       # User registration
│   ├── components/         # Shared components
│   └── lib/               # API client and utilities
├── server/
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   └── uploads/           # File storage
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Loan Applications
- `POST /api/loans/apply` - Create loan application
- `GET /api/loans/my-applications` - Get user applications
- `GET /api/loans/:applicationId` - Get specific application

### Documents
- `POST /api/documents/upload/:applicationId` - Upload documents
- `GET /api/documents/:applicationId` - Get application documents

### AI Services
- `POST /api/ai/review/:applicationId` - AI document review
- `POST /api/ai/generate-package/:applicationId` - Generate loan package
- `POST /api/ai/match-affiliate/:applicationId` - Match with affiliates

## Security Features

- JWT-based authentication
- Rate limiting
- Input validation
- File type restrictions
- Helmet.js security headers

## Next Steps

1. Set up MongoDB database
2. Configure environment variables
3. Implement OpenAI integration for advanced document analysis
4. Add email notifications
5. Set up affiliate onboarding process
6. Deploy to production

## License

MIT License - see LICENSE file for details
