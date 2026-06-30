# EasyRelay - TypeScript + Express + HTMX

Modern relay service built with:
- **TypeScript** - Type-safe development
- **Express.js** - Lightweight web framework
- **HTMX** - Dynamic HTML interactions
- **JSX** - Component-based views
- **Zod** - Runtime type validation

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Server will start on `http://localhost:3000`

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
src/
├── controllers/     # Request handlers
├── middleware/      # Express middleware
├── routes/         # API routes
├── schemas/        # Zod validation schemas
├── services/       # Business logic
├── types/          # TypeScript types
├── views/          # JSX components
└── index.ts        # Application entry point
```

## API Endpoints

### List Relays
```
GET /api/relay
```

### Create Relay
```
POST /api/relay
Content-Type: application/json

{
  "name": "My Relay",
  "description": "My relay description",
  "targetUrl": "https://example.com/webhook",
  "method": "POST",
  "timeout": 5000,
  "retries": 3,
  "enabled": true
}
```

### Get Relay
```
GET /api/relay/:id
```

### Update Relay
```
PUT /api/relay/:id
```

### Delete Relay
```
DELETE /api/relay/:id
```

## Type Safety with Zod

All request bodies are validated using Zod schemas. Invalid requests return a 400 status with detailed validation errors.

## HTMX Integration

The views use HTMX attributes for dynamic interactions:
- `hx-get` - Fetch and swap HTML
- `hx-post` - Submit forms via AJAX
- `hx-delete` - Send DELETE requests
- `hx-trigger` - Trigger conditions
- `hx-swap` - Control swap behavior

## License

MIT
