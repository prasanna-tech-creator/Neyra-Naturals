# Neyra Naturals — Herbal Hair Oil Store

Responsive single-product e-commerce storefront with three bottle-size variants of the same hair oil product, LocalStorage cart/reviews, and WhatsApp order enquiries.

## Confirmed variant pricing

| Variant | Product price | Shipping |
|---|---:|---|
| 100 ml | ₹275 | Extra; owner must configure fee or delivery-rate API |
| 200 ml | ₹550 | FREE |
| 500 ml | ₹1,375 | FREE |

All three sizes are variants of one product, not separate products.

## Configure 100 ml shipping

The 100 ml shipping fee has intentionally not been guessed. Set the confirmed fee in `backend/.env` in paise, for example `SHIPPING_100_PAISE=5000` only if the owner has confirmed ₹50. Leave unset until confirmed. For 200 ml and 500 ml, shipping is automatically ₹0.

Orders are sent through WhatsApp for confirmation and delivery details.

## Run locally

1. Install Node.js LTS.
2. In a terminal:

```bash
cd backend
npm install
```

3. Copy `.env.example` to `.env` if needed.
4. Run:

```bash
npm start
```

5. Visit `http://localhost:3000`.

## Razorpay

1. Copy `backend/.env.example` to `backend/.env`.
2. Add the Razorpay Key ID and Key Secret.
3. Set `SHIPPING_100_PAISE` only after confirming the 100 ml delivery charge.
4. Restart `npm start` after changing environment settings.

After successful verification, the checkout opens WhatsApp with the customer, product, quantity, amount and payment details.

## Product photos

Add approved real photographs to `images/`:
- `hair-oil-main.jpg`
- `hair-oil-side.jpg`
- `hair-oil-back.jpg`
- `banner.jpg`
- `logo.png` (optional)

## WhatsApp

Configured to `+91 96262 43308`. Update `js/config.js` if the store number changes. Variant, quantity, unit price, shipping and total are included in product/cart/order enquiries.

## Important production work

This is a functional starter project, not a complete production commerce platform. Before launch:
- Add a persistent database for orders and reviews.
- Add server-side order persistence if order records are needed.
- Add rate limiting, secure logging, HTTPS, backups and deployment secrets.
- Confirm stock, delivery estimates, returns/refunds, privacy policy, terms and business details.
- Confirm product ingredients, claims and directions against the physical label.
- Add a delivery-service API if 100 ml shipping must be dynamically calculated.
