# Golf Charity Platform

## Current State
Fresh workspace — no existing source files.

## Requested Changes (Diff)

### Add
- Homepage with hero section, features overview, charity impact stats, CTA
- Charity directory page listing supported charities
- 3-step signup flow: account details → subscription plan (monthly/yearly) → charity selection
- Subscriber dashboard: golf scores (Stableford, last 5), monthly prize draw status, charity allocation, winnings history
- Admin panel: draw simulation, user management, winner verification, analytics
- Authorization with role-based access (subscriber vs admin)
- Stripe payment integration for subscription billing

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Select authorization and stripe components
2. Generate Motoko backend: users, scores, draws, charities, subscriptions, winners
3. Build frontend: homepage, charity directory, signup flow, subscriber dashboard, admin panel
