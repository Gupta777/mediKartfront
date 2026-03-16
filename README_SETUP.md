# Angular 19 MediKartX Frontend Setup

## Overview
Angular 19 application for the MediKartX e-pharmacy platform with Tailwind CSS for styling.

## Project Structure
```
src/
├── app/
│   ├── core/               # Core services, models, interceptors
│   │   ├── services/       # API, Auth, Cart services
│   │   ├── models/         # TypeScript interfaces
│   │   └── interceptors/   # HTTP interceptors
│   ├── features/           # Feature modules (Auth, Medicines, Cart, Orders, etc.)
│   ├── shared/             # Shared components, pipes, directives
│   └── app.component.*     # Root component
├── assets/                 # Images, fonts, static files
└── styles.scss            # Global Tailwind + custom styles
```

## Installation & Setup

### Prerequisites
- Node.js 18+ with npm
- Angular CLI 19

### Steps

1. **Install dependencies**:
```bash
npm install
```

2. **Install styling**:
```bash
npm install --save -D tailwindcss postcss autoprefixer axios
```

3. **Configure Tailwind** (already done):
   - `tailwind.config.js` - Tailwind configuration
   - `postcss.config.js` - PostCSS configuration
   - Global `styles.scss` includes Tailwind directives

4. **Run development server**:
```bash
ng serve
```
The app runs on `http://localhost:4200` by default.

5. **Build for production**:
```bash
ng build --configuration production
```

## Features Implemented

### Core Services
- **ApiService**: HTTP client wrapper using Axios for all API calls
- **AuthService**: Handle OTP-based authentication and user state
- **CartService**: Manage shopping cart with RxJS observables

### Models
Defined TypeScript interfaces for:
- `ApiResponse<T>` - Standardized API response structure
- `User`, `Medicine`, `Category`, `Brand`
- `Cart`, `CartItem`, `Order`, `OrderItem`
- `Coupon`, `PaymentTransaction`

### Routing
- `/` → Medicines listing
- `/auth` → OTP login
- `/medicines` → Browse medicines
- `/cart` → Shopping cart
- `/checkout` → Order placement & payment
- `/orders` → Order history
- `/admin` → Admin dashboard

### Styling
Using **Tailwind CSS** with custom theme:
- Primary color: `#1f2937` (gray-900)
- Secondary color: `#10b981` (green-600)
- Accent color: `#f59e0b` (amber-500)

## API Integration

The frontend connects to the backend API at `http://127.0.0.1:5126/api`.

### Authentication Flow
1. User requests OTP via mobile number
2. User enters OTP
3. Backend verifies and returns JWT token + user data
4. Token stored in `localStorage` and sent with all subsequent requests

### Key API Endpoints
- `POST /auth/request-otp` - Request OTP
- `POST /auth/verify-otp` - Verify OTP and get token
- `GET /medicines` - List medicines
- `POST /cart/add` - Add to cart
- `POST /orders` - Place order
- `POST /payments/razorpay/create-order` - Create Razorpay order
- `POST /payments/razorpay/confirm` - Confirm Razorpay payment

## Development

### Add New Feature
1. Create folder in `src/app/features/<feature-name>`
2. Generate component: `ng g c features/<feature-name>/<feature-name>`
3. Add route in `app.routes.ts`
4. Import and use in templates

### Add New Service
1. Create in `src/app/core/services/<service-name>.ts`
2. Decorate with `@Injectable({ providedIn: 'root' })`
3. Export from `src/app/core/services/index.ts`

### Styling with Tailwind
Use utility classes directly in templates:
```html
<button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
  Click me
</button>
```

## Environment Variables

Create `.env.local` (not checked in) for local development:
```
NG_APP_API_URL=http://127.0.0.1:5126/api
NG_APP_ENV=development
```

## Deployment

### Docker
```bash
# Build Docker image
docker build -f Dockerfile -t medikartx-frontend:latest .

# Run container
docker run -p 80:4200 medikartx-frontend:latest
```

### Production Build
```bash
ng build --configuration production
# Deploy dist/medikartx-frontend/ to your hosting
```

## Troubleshooting

### Port 4200 already in use
```bash
ng serve --port 4300
```

### Clear node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind classes not applying
- Ensure `styles.scss` has `@tailwind` directives
- Check `tailwind.config.js` content paths include `src/**/*.{html,ts}`
- Restart dev server

## Next Steps

- [ ] Implement feature components (Auth, Medicines, Cart, Checkout, Orders)
- [ ] Add shopping cart UI with item management
- [ ] Implement payment gateway (Razorpay)
- [ ] Add order tracking
- [ ] Implement admin dashboard
- [ ] Add PWA support
- [ ] Add unit tests (Jasmine/Karma)
- [ ] Implement state management (NgRx optional)
