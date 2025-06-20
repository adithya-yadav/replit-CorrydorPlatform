# Replit Project Guide

## Overview

Corrydor is a mobile-first web platform for influencer communities with role-based access, content sharing, referrals, and messaging. Built using React frontend with Express.js backend and PostgreSQL database.

## System Architecture

**Current State**: Complete mobile-first web application with authentication, role-based access, and core features
**Technology Stack**: React + TypeScript frontend, Express.js backend, PostgreSQL with Drizzle ORM

The repository contains:
- **Frontend**: React with Vite, TailwindCSS, mobile-first responsive design
- **Backend**: Express.js server with session-based authentication
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: Custom components with #9ACD32 (yellowgreen) primary color

## Key Components

**Frontend**: 
- React with TypeScript and Vite
- Mobile-first responsive design with TailwindCSS
- React Query for API state management
- Wouter for client-side routing
- Custom UI components with #9ACD32 color scheme

**Backend**: 
- Express.js with TypeScript
- Session-based authentication (no Replit dependencies)
- RESTful API endpoints
- WebSocket support for real-time messaging

**Database**: 
- PostgreSQL with connection pooling
- Drizzle ORM for type-safe database operations
- Complete schema for users, communities, messages, notifications

**Authentication**: 
- Session-based authentication system
- Three user roles: admin, influencer, user (customer)
- Role-based access control for features

## Data Flow

1. **Authentication**: Session-based login/register → User data stored in PostgreSQL
2. **Communities**: Influencers create communities → Users join with optional referrals
3. **Messaging**: Direct 1-on-1 messaging between users via WebSocket
4. **Notifications**: Automatic notifications for referrals, joins, messages
5. **Admin Panel**: Full platform oversight and user management

## External Dependencies

**Current Dependencies**: 
- React ecosystem (React, React Query, Wouter)
- Express.js with session middleware
- PostgreSQL with Drizzle ORM
- TailwindCSS for styling
- Lucide React for icons

**Database**: PostgreSQL (already provisioned)

## Deployment Strategy

**Platform**: Standard web deployment (no Replit-specific dependencies)
**Current Setup**: Express server with Vite dev proxy for development
**Production Ready**: Yes, with proper environment variable configuration

## Recent Changes

```
June 20, 2025:
✓ Built complete mobile-first web application
✓ Implemented #9ACD32 (yellowgreen) color scheme
✓ Created role-based authentication (admin/influencer/user)
✓ Built community management system
✓ Added real-time messaging capabilities
✓ Implemented referral tracking system
✓ Created admin dashboard for platform oversight
✓ Designed responsive mobile-first UI
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
Primary color: #9ACD32 (yellowgreen)
Platform type: Mobile-first web application (not native mobile)
No Replit dependencies: Standard web technologies only
```

## Development Notes

**Current Status**: Fully functional mobile-first web platform ready for use

**Key Features Implemented**:
1. **Role-based Access**: Three distinct user types with appropriate permissions
2. **Community Management**: Influencers can create and manage communities
3. **Referral System**: Track user referrals with automatic notifications
4. **Real-time Messaging**: WebSocket-based 1-on-1 chat system
5. **Notification System**: Smart notifications for platform activities
6. **Admin Dashboard**: Complete platform oversight and analytics
7. **Mobile-first Design**: Optimized for mobile devices with touch-friendly UI

**Database Schema**: Complete schema with proper relationships between users, communities, messages, and notifications

**Next Steps**: Ready for deployment and user testing