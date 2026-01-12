# 🛋️ AI-Powered E-Commerce Platform

A modern, full-stack e-commerce platform for furniture retail featuring an intelligent AI shopping assistant, real-time inventory management, and seamless payment processing.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Sanity](https://img.shields.io/badge/Sanity-CMS-red?style=flat-square&logo=sanity)
![Stripe](https://img.shields.io/badge/Stripe-Payments-purple?style=flat-square&logo=stripe)

## 🌟 Key Features

### 🤖 AI Shopping Assistant
- **Intelligent Product Search**: Natural language product discovery using AI-powered tools
- **Order Tracking**: Authenticated users can query their order history via conversational AI
- **Context-Aware Recommendations**: AI suggests similar products based on user preferences
- **Multi-Tool Agent**: Built with Vercel AI SDK's `ToolLoopAgent` for complex interactions

### 🛒 E-Commerce Core
- **Product Catalog**: Browse furniture by categories (sofas, tables, chairs, storage, lighting, beds)
- **Advanced Filtering**: Filter by material, color, price range, and stock availability
- **Real-Time Search**: Instant product search with GROQ queries
- **Product Gallery**: Image carousel with hotspot support for detailed product views
- **Stock Management**: Real-time inventory tracking with low-stock warnings

### 💳 Payment & Checkout
- **Stripe Integration**: Secure payment processing with Stripe Checkout
- **Webhook Handling**: Real-time order status updates via Stripe webhooks
- **Order Management**: Complete order lifecycle from cart to delivery
- **Price Formatting**: Automatic GBP currency formatting

### 👤 User Authentication
- **Clerk Integration**: Secure user authentication and session management
- **Protected Routes**: Order history and checkout restricted to authenticated users
- **User Profiles**: Personalized shopping experience with saved orders

### 📦 Order System
- **Order Tracking**: View order history with detailed status updates
- **Status Workflow**: Pending → Paid → Shipped → Delivered
- **Order Details**: Line items, totals, and shipping information
- **Email Notifications**: (Ready for integration with order confirmations)

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Skeleton Loading**: Smooth loading states for better UX
- **Interactive Components**: Built with Radix UI primitives
- **Shopping Cart**: Persistent cart with Zustand state management
- **Toast Notifications**: User feedback with Sonner

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16.1 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x
- **UI Components**: Radix UI, Lucide Icons
- **State Management**: Zustand
- **Carousels**: Embla Carousel

### Backend & CMS
- **CMS**: Sanity (Headless CMS)
- **Database**: Sanity Content Lake
- **Queries**: GROQ (Graph-Relational Object Queries)
- **Real-time**: Sanity Live Content API

### AI & Integrations
- **AI SDK**: Vercel AI SDK 6.0
- **AI Provider**: Hugging Face (Mistral-7B-Instruct)
- **Payments**: Stripe
- **Authentication**: Clerk

### Development Tools
- **Linting**: Biome
- **Package Manager**: npm
- **Type Safety**: TypeScript with strict mode

## 📁 Project Structure

```
ecommerce_ai_platform/
├── app/
│   ├── (app)/              # Main application routes
│   │   ├── checkout/       # Checkout flow
│   │   ├── orders/         # Order history & details
│   │   └── products/       # Product listing & details
│   ├── api/
│   │   ├── chat/           # AI assistant endpoint
│   │   └── webhooks/       # Stripe webhook handler
│   └── studio/             # Sanity Studio CMS
├── components/
│   ├── app/                # Application components
│   │   ├── CartSheet.tsx
│   │   ├── ChatSheet.tsx
│   │   ├── ProductFilters.tsx
│   │   └── ...
│   └── ui/                 # Reusable UI components
├── lib/
│   ├── ai/                 # AI agent & tools
│   │   ├── shopping-agent.ts
│   │   └── tools/
│   ├── constants/          # App constants
│   └── utils.ts            # Utility functions
├── sanity/
│   ├── lib/                # Sanity client config
│   ├── queries/            # GROQ queries
│   └── schemas/            # Content schemas
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm or yarn
- Sanity account
- Stripe account
- Clerk account
- Hugging Face API key

### Environment Variables

Create a `.env.local` file:

```env
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# AI
HUGGING_FACE_API_KEY=hf_...
```

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run Stripe webhook listener (separate terminal)
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Open Sanity Studio (optional)
# Navigate to http://localhost:3000/studio
```

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Core Functionality

### AI Shopping Assistant

The AI assistant uses a tool-based architecture:

- **`searchProducts`**: Searches products by query, category, material, color, and price
- **`getMyOrders`**: Retrieves user's order history (authenticated users only)

Example queries:
- "Show me leather sofas under £1000"
- "What orders do I have?"
- "Find me oak dining tables"

### Product Management

Products are managed through Sanity CMS with the following schema:
- Name, description, price
- Categories, materials, colors
- Stock levels and availability
- Image galleries with hotspots
- Dimensions and specifications

### Order Flow

1. **Browse** → User browses products
2. **Cart** → Add items to cart (Zustand state)
3. **Checkout** → Stripe Checkout session
4. **Payment** → Stripe processes payment
5. **Webhook** → Order status updated in Sanity
6. **Confirmation** → User sees order in history

## 🔒 Security Features

- Environment variable protection
- Stripe webhook signature verification
- Clerk session management
- Server-side API routes for sensitive operations
- CORS and CSP headers

## 📊 Performance Optimizations

- Next.js Image Optimization
- Incremental Static Regeneration (ISR)
- React Server Components
- Lazy loading with Suspense
- Optimized bundle size with tree-shaking

## 🧪 Code Quality

- TypeScript for type safety
- Biome for linting and formatting
- Consistent code style
- Component-based architecture
- Separation of concerns

## 🚧 Future Enhancements

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications for orders
- [ ] Admin dashboard for inventory
- [ ] Multi-language support
- [ ] Advanced analytics

## 📝 License

This project is private and proprietary.

## 👨‍💻 Developer

Built with ❤️ using modern web technologies to showcase full-stack development skills including:
- Advanced React patterns (Server Components, Suspense)
- AI integration with tool-based agents
- Payment processing and webhooks
- Headless CMS integration
- Authentication and authorization
- State management and data fetching
- Responsive UI/UX design

---

**Note**: This is a portfolio project demonstrating proficiency in modern web development, AI integration, and e-commerce best practices.
