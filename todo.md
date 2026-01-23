# Neura - AI-Powered UI/UX Design Generator TODO

## Backend Setup
- [x] Convert tRPC setup to REST API with Express routes
- [x] Create REST API endpoints structure
- [x] Set up middleware (CORS, JSON parsing, auth)

## Database Schema
- [x] Create users table
- [x] Create designs table
- [x] Create design_images table
- [x] Create categories table
- [x] Create likes table
- [x] Create ai_generation_logs table
- [x] Create export_logs table
- [x] Push database migrations

## Backend API Endpoints
- [x] POST /api/auth/register - User registration (via OAuth)
- [x] POST /api/auth/login - User login (via OAuth)
- [x] GET /api/auth/me - Get current user
- [x] POST /api/auth/logout - User logout
- [x] POST /api/designs/generate - Generate design from prompt
- [x] GET /api/designs/my-designs - Get user's designs
- [x] GET /api/designs/:id - Get specific design
- [x] DELETE /api/designs/:id - Delete design
- [x] POST /api/designs/:id/like - Like a design
- [x] POST /api/designs/:id/unlike - Unlike a design
- [x] POST /api/designs/:id/export - Export design (PNG/PDF/StyleGuide)
- [x] GET /api/gallery - Get public gallery with filters
- [x] GET /api/categories - Get all categories
- [ ] POST /api/designs/:id/share - Share design

## Frontend Components
- [x] Navigation header with logo and menu
- [x] Landing/home page with hero section
- [x] Design generator page with prompt input
- [x] Results page showing design variations
- [x] User gallery/dashboard (My Designs)
- [x] Public gallery with filtering
- [x] Design detail view (in Results page)
- [x] Export modal (in Results page)
- [ ] User profile page
- [x] Authentication pages (via OAuth)

## Frontend Pages
- [x] Home page (landing)
- [x] Generate page (design creation)
- [x] Results page (design variations)
- [x] My Designs page (user designs)
- [x] Gallery page (public designs)
- [x] Design detail page (in Results)
- [ ] Profile page

## AI Integration
- [x] Set up placeholder NVIDIA Nemotron API
- [x] Set up placeholder DALL-E API
- [x] Create prompt refinement service
- [x] Create image generation service
- [x] Mock design generation for testing

## Features
- [x] User authentication (login/register via OAuth)
- [x] Design generation from natural language prompts
- [x] Multiple design variations (3 variations)
- [x] Design export (PNG, PDF, Style Guide)
- [x] Save designs to gallery
- [x] Like/unlike designs
- [ ] Share designs
- [x] Public gallery with search and filters
- [x] Category filtering
- [x] Design history (My Designs page)
- [ ] User profile management

## UI/UX Design
- [x] Modern color palette and design system (dark theme with purple/pink gradient)
- [x] Responsive design (mobile, tablet, desktop)
- [x] Loading states and animations
- [x] Error handling and user feedback
- [x] Smooth transitions and interactions
- [ ] Accessibility features (ARIA labels, keyboard navigation)

## Testing & Deployment
- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Test design generation
- [ ] Test export functionality
- [ ] Test gallery and filtering
- [ ] Create checkpoint
- [ ] Deploy application

## JWT Authentication Refactoring
- [x] Replace Manus OAuth with JWT authentication
- [x] Create user registration endpoint
- [x] Create user login endpoint
- [x] Create JWT token generation utility
- [x] Update context middleware for JWT
- [x] Update frontend auth hooks for JWT
- [x] Create login/register page
- [x] Remove Manus OAuth dependencies
