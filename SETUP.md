# Neura - AI-Powered UI/UX Design Generator Setup Guide

## Overview
Neura is a modern web application that generates professional website designs using AI. It features a React Vite frontend, Express REST API backend, and MySQL database.

## Prerequisites
- Node.js 18+ and npm/pnpm
- MySQL 8.0+ (or compatible database)
- API Keys for:
  - OpenAI DALL-E (for image generation)
  - NVIDIA Nemotron (for prompt refinement)
  - Manus OAuth (for authentication)

## Project Structure
```
neura/
├── client/                 # React Vite frontend
│   ├── src/
│   │   ├── pages/         # Page components (Home, Generate, Results, Gallery, MyDesigns)
│   │   ├── components/    # Reusable UI components
│   │   └── App.jsx        # Main app router
│   └── index.html
├── server/                # Express backend
│   ├── routes/            # API route modules (auth, designs, gallery, categories)
│   ├── middleware/        # Authentication and context middleware
│   ├── services/          # Business logic (AI service)
│   ├── index.js          # Server entry point
│   ├── db.js             # Database queries
│   └── oauth.js          # OAuth integration
├── drizzle/              # Database schema and migrations
│   └── schema.ts         # Table definitions
├── package.json
├── vite.config.js
└── drizzle.config.ts
```

## Installation Steps

### 1. Install Dependencies
```bash
cd neura
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/neura_db

# OAuth (Manus)
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
JWT_SECRET=your_jwt_secret_key
OWNER_OPEN_ID=your_owner_id
OWNER_NAME=Your Name

# AI APIs (Placeholder - Replace with Real Keys)
DALLE_API_KEY=sk-your-openai-key
NEMOTRON_API_KEY=your-nvidia-key

# App Configuration
VITE_APP_TITLE=Neura
NODE_ENV=development
PORT=3000
```

### 3. Set Up Database

```bash
# Create MySQL database
mysql -u root -p -e "CREATE DATABASE neura_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run migrations
pnpm db:push
```

### 4. Start Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user
- `GET /api/oauth/callback` - OAuth callback

### Designs
- `POST /api/designs/generate` - Generate design from prompt
- `GET /api/designs/my-designs` - Get user's designs
- `GET /api/designs/:id` - Get design details
- `DELETE /api/designs/:id` - Delete design
- `POST /api/designs/:id/like` - Like a design
- `POST /api/designs/:id/unlike` - Unlike a design
- `POST /api/designs/:id/export` - Export design

### Gallery
- `GET /api/gallery` - Get public gallery with filters
- `GET /api/categories` - Get all design categories

## Frontend Pages

1. **Home** (`/`) - Landing page with features and CTA
2. **Generate** (`/generate`) - Design creation with prompt input
3. **Results** (`/results/:id`) - View design variations and export options
4. **Gallery** (`/gallery`) - Browse public designs with filters
5. **My Designs** (`/my-designs`) - User's personal design collection

## Integrating Real AI APIs

### OpenAI DALL-E Integration
1. Get API key from https://platform.openai.com/api-keys
2. Update `DALLE_API_KEY` in `.env.local`
3. Modify `server/services/aiService.js`:

```javascript
export async function generateImagesWithDALLE(prompt) {
  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.DALLE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: prompt,
      n: 3,
      size: '1024x1024',
      model: 'dall-e-3',
    }),
  });
  const data = await response.json();
  return data.data.map(img => img.url);
}
```

### NVIDIA Nemotron Integration
1. Get API key from NVIDIA API catalog
2. Update `NEMOTRON_API_KEY` in `.env.local`
3. Modify `server/services/aiService.js`:

```javascript
export async function refinePromptWithNemotron(prompt) {
  const response = await fetch('https://api.nvcf.nvidia.com/v2/nvcf/pexec/functions/...', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.NEMOTRON_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: [
        { role: 'system', content: 'You are a UI/UX design expert...' },
        { role: 'user', content: prompt },
      ],
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
}
```

## Building for Production

```bash
pnpm build
pnpm start
```

## Database Schema

### Users Table
- Stores user information and authentication details
- Connected to designs and likes

### Designs Table
- Stores design metadata (title, prompt, category, status)
- Connected to design_images, likes, and logs

### Design Images Table
- Stores image URLs for each design variation
- Linked to designs table

### Categories Table
- Predefined design categories (e-commerce, portfolio, blog, etc.)
- Referenced by designs

### Likes Table
- Tracks user likes on designs
- Enables like/unlike functionality

### AI Generation Logs
- Logs AI generation requests and responses
- Tracks generation time and status

### Export Logs
- Logs design exports
- Tracks export formats and timestamps

## Customization

### Change Theme Colors
Edit `client/src/index.css` to modify the dark theme colors:
```css
@layer base {
  :root {
    --background: 15 23 42; /* Slate 900 */
    --foreground: 248 250 252; /* Slate 50 */
    --primary: 168 85 247; /* Purple 500 */
    --secondary: 236 72 153; /* Pink 500 */
  }
}
```

### Add New Design Categories
1. Update `drizzle/schema.ts` if needed
2. Add categories via database or API
3. Update category filter in `client/src/pages/Gallery.jsx`

### Customize Design Generation
Modify `server/services/aiService.js` to change:
- Number of variations generated
- Image dimensions
- Prompt refinement logic
- Export formats

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check DATABASE_URL in `.env.local`
- Ensure database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### OAuth Not Working
- Verify VITE_APP_ID and OAUTH_SERVER_URL
- Check OAuth callback URL is registered in Manus dashboard
- Clear browser cookies and try again

### AI Generation Failing
- Verify API keys are correct
- Check API key permissions
- Review API rate limits
- Check `server/services/aiService.js` for errors

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && pnpm install`
- Clear build cache: `rm -rf dist && pnpm build`

## Support & Resources

- **Manus Documentation**: https://docs.manus.im
- **React Documentation**: https://react.dev
- **Express Documentation**: https://expressjs.com
- **Drizzle ORM**: https://orm.drizzle.team
- **OpenAI API**: https://platform.openai.com/docs

## License
MIT

## Notes
- All API tokens are currently placeholders. Replace with real keys before deployment.
- The app uses Manus OAuth for authentication. Configure your OAuth app in the Manus dashboard.
- Design generation currently returns mock images. Integrate real AI APIs for actual generation.
- The database uses MySQL. For production, ensure proper backups and security.
