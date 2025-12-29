# PayPal Subscription Integration Setup

## Prerequisites

1. Create a PayPal Developer account at [https://developer.paypal.com/](https://developer.paypal.com/)
2. Create a new app in the PayPal Developer Dashboard
3. Get your **Client ID** from the app credentials
4. **Create Subscription Plans** in PayPal Dashboard:
   - Go to Products > Subscriptions
   - Create a plan for each subscription tier (Pro, Team, etc.)
   - Copy the **Plan ID** (starts with `P-`) for each plan

## Configuration

1. Create a `.env.local` file in the `link_me_front-end` directory:

```bash
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id_here
```

2. Replace `your_paypal_client_id_here` with your actual PayPal Client ID

3. **Update PayPal Plan IDs** in `components/pay/PaymentForm.tsx`:
   - Find the `getPayPalPlanId` function
   - Replace placeholder IDs with your actual PayPal Plan IDs:
   ```typescript
   const planMapping: Record<number, string> = {
     2: "P-YOUR-PRO-PLAN-ID",  // Replace with actual Pro plan ID
     3: "P-YOUR-TEAM-PLAN-ID", // Replace with actual Team plan ID
   }
   ```

## Testing

For testing, you can use PayPal Sandbox credentials:
- Go to [PayPal Sandbox](https://www.sandbox.paypal.com/)
- Create subscription plans in Sandbox mode
- Use sandbox test accounts for testing subscriptions

## Usage

The PayPal subscription integration is automatically used in the payment page when a user selects a paid plan:

1. User clicks on a plan from the pricing section
2. User is redirected to `/pay?plan={planName}`
3. User clicks on "Subscribe with PayPal" accordion
4. PayPal subscription buttons appear
5. After successful subscription, user is redirected to `/payment-success`

## Features

- ✅ Secure PayPal subscription integration
- ✅ Accordion-based payment UI
- ✅ Success/Error handling
- ✅ Subscription tracking with PayPal Subscription ID
- ✅ Automatic redirect after subscription activation
- ✅ Recurring billing support

## Files Structure

```
components/pay/
├── PayPalCheckout.tsx    # PayPal buttons and payment logic
├── PaymentForm.tsx       # Payment form with accordion
├── PlanCard.tsx          # Plan information display
└── PayPageContent.tsx    # Main payment page content

app/
├── pay/page.tsx          # Payment page
└── payment-success/      # Success page after payment
```

## Notes

- The integration uses `@paypal/react-paypal-js` package
- Payment is processed in sandbox mode by default
- For production, change to production client ID and credentials

