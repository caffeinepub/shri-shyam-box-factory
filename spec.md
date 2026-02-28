# Shri Shyam Box Factory

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Home page with hero banner, brand tagline, featured sweet box products
- Product catalogue page showing different Indian sweet/gift box types with name, description, and price
- Order inquiry form (name, phone, email, box type, quantity, message)
- About & Contact page with brand story and contact details

### Modify
- None

### Remove
- None

## Implementation Plan

**Backend:**
- `Product` type: id, name, description, price, category, imageUrl
- `Inquiry` type: id, name, phone, email, boxType, quantity, message, timestamp
- `getProducts()` -- returns list of sweet box products
- `submitInquiry(inquiry)` -- stores a customer inquiry
- `getInquiries()` -- admin: returns all inquiries

**Frontend:**
- Navigation bar with logo and links (Home, Products, About, Contact)
- Home page: Hero banner with brand name and tagline, featured products section, call-to-action button
- Products page: Grid of product cards (image, name, description, price, "Enquire" button)
- Order Inquiry form: Modal or dedicated page with name, phone, email, box type selector, quantity, message fields
- About & Contact page: Brand story section, contact details (phone, address, email)
- Footer with copyright and quick links
