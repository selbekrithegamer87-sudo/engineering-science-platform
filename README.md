# Engineering Science Education Platform

A Next.js-based educational platform designed for engineering science courses targeting preparatory class students.

## Features

- **📚 Comprehensive Lessons** - Detailed course content covering all engineering science topics
- **✏️ Problem Sets** - Extensive problem collections with step-by-step solutions
- **📥 Resources** - Downloadable PDFs, notes, and reference materials
- **👤 User Accounts** - Create accounts and track learning progress
- **🔍 Full-Text Search** - Easily find lessons, problems, and resources
- **📊 Progress Tracking** - Monitor your learning journey and achievements

## Technology Stack

- **Framework**: Next.js 14+ (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Prisma ORM with SQLite (development) / PostgreSQL (production)
- **Authentication**: NextAuth.js
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Initialize the database:
   ```bash
   npx prisma migrate dev
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layout
├── components/       # Reusable React components
├── lib/             # Utility functions and helpers
└── styles/          # Global styles

prisma/
├── schema.prisma    # Database schema definition
└── migrations/      # Database migration files
```

## Key Pages

- `/` - Home page with feature overview
- `/lessons` - Browse all courses and lessons
- `/problems` - Practice problem sets with solutions
- `/resources` - Download educational materials
- `/dashboard` - User profile and progress tracking
- `/admin` - Content management (admin only)

## Database Schema

The application uses Prisma ORM with the following main entities:

- **Users** - Student accounts and authentication
- **Courses** - Engineering science courses
- **Lessons** - Individual lesson content within courses
- **Problems** - Practice problems with solutions
- **Progress** - Track student progress per lesson
- **Resources** - Downloadable materials (PDFs, etc.)

## Development

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Lint Code
```bash
npm run lint
```

### Prisma Commands
```bash
# Create new migration
npx prisma migrate dev --name add_feature

# View database UI
npx prisma studio

# Generate Prisma client
npx prisma generate
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or suggestions, please contact the development team.

---

**Last Updated**: May 2026
