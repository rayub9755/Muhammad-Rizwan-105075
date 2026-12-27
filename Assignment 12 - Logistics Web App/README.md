# SwiftDrop

A parcel delivery web app where customers book and track parcels, and admins manage deliveries.

**Live demo:** Open " https://assignment-12-logistics-web-app.vercel.app/ ".

## Product Vision & USP
**Target users:** home-based businesses, Instagram and WhatsApp sellers, and small shops.

Large couriers such as TCS and DHL serve a very wide market. SwiftDrop aims to be a simple tool for small sellers:
- **Upfront pricing:** the delivery fee is shown before booking.
- **COD tracking:** sellers record the cash to collect and see how much is still awaiting delivery.
- **WhatsApp sharing:** a tracking link can be sent to the receiver in one tap.
- **Success rate:** admins see the share of closed orders that were delivered.

## Features
- **Accounts:** register, log in, log out, and stay logged in after refresh.
- **Customer:** book Standard or Express shipments, get an automatic price and tracking ID, search and filter, cancel while Pending.
- **Public tracking:** progress bar and status history without emails or phone numbers.
- **Admin:** summary cards, status updates with notes, and record deletion.

## Tech Stack
React (Vite), JavaScript, react-router-dom, Context API with useReducer, Tailwind CSS.

**Database:** localStorage (no backend).

## Setup
Requires Node.js (LTS).

```bash
npm install
npm run dev
```
Open http://localhost:5173. To create a production build, run `npm run build`.

## Demo Logins
| Role | Email | Password |
|---|---|---|
| Admin | admin@swiftdrop.pk | admin123 |
| Customer | customer@swiftdrop.pk | customer123 |

## Pricing
| Type | First kg | Each extra kg (rounded up) |
|---|---|---|
| Standard | PKR 200 | PKR 80 |
| Express | PKR 350 | PKR 130 |

## Folder Structure
```
src/
├── components/   Navbar, StatusBadge, TrackingStepper, routes/
├── context/      AuthContext, ShipmentContext
├── pages/        Home, Login, Register, Track, Dashboard, CreateShipment, Admin
├── services/     localStorage.js
├── utils/        priceCalculator.js, generateTrackingId.js
└── App.jsx
```

## Screenshots
Save images in a `screenshots` folder with these names.

![Home](screenshots/home.png)
![Customer dashboard](screenshots/dashboard.png)
![Tracking](screenshots/track.png)
![Admin panel](screenshots/admin.png)

## Limitations
- Data is saved only in the browser where it was created, so another device cannot see it.
- Passwords are stored unencrypted. This is a demo, so do not use real passwords.
