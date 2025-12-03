# PrepFox - E-commerce Management Platform

## Overview
PrepFox is an AI-powered e-commerce management platform designed for sellers operating across multiple marketplaces (Shopify, eBay, Amazon, Walmart). Its core purpose is to automate and streamline critical e-commerce operations, including product optimization, repricing, shipping, and analytics. The platform offers multi-tenant isolation, multi-warehouse support, and robust fulfillment workflows. PrepFox aims to provide a unified, efficient, and scalable solution for e-commerce businesses, enhancing market potential through comprehensive automation and management tools.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions
The frontend is built with React 18 and TypeScript, utilizing Vite, Shadcn/UI (Radix UI + Tailwind CSS), TanStack Query for server state, and React Router for routing. The design emphasizes responsiveness, dynamic elements, and comprehensive dashboards.

### Technical Implementations
The backend is powered by Express.js with TypeScript on Node.js and uses Drizzle ORM for type-safe PostgreSQL interactions.

**Authentication System**: Unified JWT-based authentication with consolidated role-based access control (Admin, Staff, Client), dynamically calculated `is_admin` status, and granular permissions. JWTs include `userId`, `email`, `role`, `is_admin`, and merged permissions. Frontend `AuthContext` provides role-based helpers.

**API & Security**: The API is RESTful, secured through multi-tenant isolation, role-based access, and ownership verification. All marketplace OAuth credentials are encrypted at rest using AES-256-GCM with PBKDF2 key derivation. OAuth flows use HMAC-signed state parameters with server-side nonce validation.

**Marketplace Integrations**: Unified sync endpoints handle both Shopify and eBay platforms with automated platform detection, full product and order synchronization including pagination, progress tracking via Server-Sent Events (SSE), and comprehensive sync history logging. Server-side pagination and filtering are implemented.

**Database Schema Architecture**: Store configurations are managed in dedicated platform-specific tables (`shopifyStores`, `ebayStores`) for improved type safety, storing encrypted credentials and platform-specific fields.

### Feature Specifications
-   **Unified Product Database**: `fulfillment_products` acts as the single source of truth for product data, supporting CRUD, bulk updates, smart cache invalidation, and sync progress metrics, including Shopify metadata for filtering.
-   **Product Filtering System**: Multi-select collapsible badge filters for vendor, product type, and tags, with server-side filtering and counts.
-   **AI & Automation**: AI-powered content generation (titles, descriptions, SEO) with custom prompt-based optimization and dynamic repricing. The simplified AI optimization uses direct prompt input (no complex pattern learning) to optimize products and can apply changes directly to source Shopify stores.
-   **Repricer Module**: Multi-tenant, cross-store strategy reuse, guardrails, and various rule types.
-   **Shipping Module**: Multi-carrier support (UPS, Canada Post), dual account types (PrepFox managed + merchant-owned), automated billing, rate shopping, label printing, and enhanced tracking. Features a layered architecture (Component → Hook → SDK → BFF/REST → Domain Services → Database) and a comprehensive Client SDK. Supports dual account types (PrepFox Carriers and Merchant Accounts) and per-account service preferences. Shipping draft persistence is implemented with a 500ms debounce.
-   **Multi-Warehouse & Fulfillment**: Supports multiple warehouses and a comprehensive fulfillment workflow (inventory submission, receiving, inspection, picking, packing, shipping) with audit trails.
-   **Inventory Submission System**: Multi-step wizard with draft saving, real-time prep cost calculation, admin approval, automated billing, and receiving integration.
-   **Analytics Modules**: Dedicated modules for Repricing Analytics, Sales Analytics, and AI Optimization.
-   **Returns Management Module**: Public customer portal for return requests, merchant approval, label generation, and refund processing.
-   **Marketplace Sync System**: Detailed logging, comprehensive tracking, multi-marketplace support, performance monitoring, and rate limiting for Shopify and eBay.
-   **eBay Integration**: Full OAuth 2.0 integration with authorization code grant flow, encrypted credential storage, automatic token refresh, and server-side nonce validation. Dedicated database tables manage eBay-specific data.
-   **Listing Quality Scoring System**: Intelligent product listing quality analysis across all stores (0-100 score across 5 dimensions: Title, Media, Description, Attributes, Commercial Quality) with admin-configurable weighted criteria and thresholds.
-   **Product Import System**: Supports bulk CSV import for fulfillment products and an admin-only CSV/JSON import for the public store catalog. Includes automated pricing normalization with brand stripping, original price storage, 20% markup, and 50/50 pricing bands based on product ID.
-   **Store Orders & Checkout System**: Complete e-commerce purchasing flow with Stripe integration. Manages orders through various statuses (pending, payment_processing, paid, processing, shipped, delivered, cancelled, refunded, failed) and payment statuses. Includes `OrderService` for order management, dedicated API routes, and frontend components for checkout. Supports guest checkout and applies 13% HST for tax calculation.
-   **Transactional Email System**: Complete email service using Resend with branded templates for various transactional emails (Order Confirmation, Order Shipped, Welcome, Password Reset, Admin Notifications). Features HTML templates with plain text fallbacks, MSO compatibility, and comprehensive email logging to the `email_logs` table.
-   **PrepFox Store Admin Module**: Dedicated admin section for managing the public PrepFox store, including a Store Analytics Dashboard, Product management, Order management (awaiting shipment, shipped), and Refund requests.

### System Design Choices
The system uses PostgreSQL with Drizzle ORM. Security prioritizes robust multi-tenant isolation and role-based access controls. The architecture is designed for scalability to handle multiple marketplaces and high transaction volumes.

## External Dependencies

-   **PostgreSQL**: Primary relational database.
-   **Shopify**: REST and GraphQL APIs for product and order management.
-   **eBay**: OAuth 2.0 API (Sell APIs) for listings, orders, and inventory management.
-   **Amazon**: Marketplace Web Service (MWS) for product and order data.
-   **Walmart**: Marketplace API.
-   **UPS**: Rating and shipping APIs. (Note: Canada→Canada shipments require UPS Developer Support to enable "Canada" as origin country.)
-   **Canada Post**: SOAP-based web services for shipping.
-   **Stripe**: Subscription billing and payment processing.
-   **OpenAI/Custom AI**: For product optimization and content generation.