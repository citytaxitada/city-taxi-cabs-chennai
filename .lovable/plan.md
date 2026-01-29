
# Dynamic Pricing Database Implementation Plan

## Overview
This plan will migrate the hardcoded pricing formulas in `usePricingEngine.tsx` to database-driven pricing, allowing admins to edit all tariffs from the dashboard. We'll create new database tables and corresponding admin UI components.

---

## Phase 1: Database Schema Changes

### New Tables to Create

#### 1. `airport_transfer_slabs` Table
Stores the slab-based pricing for airport transfers.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| vehicle_type | text | 'sedan', 'suv', 'maxi_cab' |
| max_km | numeric | Maximum km for this slab (e.g., 10, 15, 20) |
| price | numeric | Fixed price for this slab |
| is_active | boolean | Enable/disable |
| created_at | timestamp | Created timestamp |

**RLS**: Public read, admin-only write.

#### 2. `outstation_pricing` Table  
Stores one-way and round-trip outstation pricing formulas.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| trip_type | text | 'one_way' or 'round_trip' |
| vehicle_type | text | 'sedan', 'suv', 'maxi_cab' |
| base_km | numeric | Minimum km (130 for one-way, 250/day for round) |
| base_price | numeric | Price for base km |
| extra_per_km | numeric | Rate for additional km |
| driver_bata | numeric | Driver allowance |
| is_active | boolean | Enable/disable |
| created_at | timestamp | Created timestamp |

**RLS**: Public read, admin-only write.

#### 3. `local_rental_packages` Table
Stores fixed-price local rental packages.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| package_key | text | '4hr-40km', '5hr-50km', etc. |
| hours | integer | Duration in hours |
| km_limit | integer | Included kilometers |
| sedan_price | numeric | Sedan price |
| suv_price | numeric | SUV price |
| maxi_cab_price | numeric | Maxi Cab price |
| is_active | boolean | Enable/disable |
| sort_order | integer | Display order |
| created_at | timestamp | Created timestamp |

**RLS**: Public read, admin-only write.

---

## Phase 2: Admin Dashboard Components

### New Components to Create

#### 1. `AirportTransferSlabsManager.tsx`
- Table view of all slabs by vehicle type
- Add/Edit/Delete slabs
- Visual slab chart showing price tiers
- Group slabs by vehicle type (Sedan | SUV | Maxi Cab tabs)

#### 2. `OutstationPricingManager.tsx`
- Side-by-side view: One-Way vs Round-Trip
- Edit base km, base price, extra per km, driver bata
- Per vehicle type rows
- Preview calculator showing sample prices

#### 3. `LocalPackagePricingManager.tsx`
- Table of all packages (4hr-40km to 12hr-120km)
- Edit prices for all 3 vehicle types in each row
- Add custom packages
- Sort order control

---

## Phase 3: Code Changes

### File: `src/hooks/usePricingEngine.tsx`

**Changes:**
1. Add new state for database-loaded pricing:
   - `airportSlabs`
   - `outstationPricing`
   - `localPackages`

2. Modify `fetchPricingData()` to load all 3 new tables

3. Update calculation functions to use database values with fallback to current hardcoded values for backwards compatibility

### File: `src/pages/AdminSettings.tsx`

**Changes:**
1. Import new manager components
2. Add them to the Pricing tab

---

## Phase 4: Migration Data

Pre-populate the new tables with current hardcoded values:

### Airport Transfer Slabs
```text
Sedan: 0-10km=₹600, 10-15km=₹700, 15-20km=₹800, ... up to 120km=₹2220
SUV: 0-10km=₹900, 10-15km=₹1000, 15-20km=₹1200, ... up to 120km=₹4850
Maxi Cab: 0-35km=₹3500, 35-40km=₹4000, ... up to 120km=₹7700
```

### Outstation Pricing
```text
One-Way Sedan: Base 130km=₹2220, Extra @₹14/km, Bata=₹400
One-Way SUV: Base 130km=₹3100, Extra @₹20/km, Bata=₹500
One-Way Maxi: Base 250km=₹7000, Extra @₹24/km, Bata=₹1000

Round-Trip Sedan: Base 250km/day=₹3650, Extra @₹13/km, Bata=₹400/day
Round-Trip SUV: Base 250km/day=₹4850, Extra @₹17/km, Bata=₹600/day
Round-Trip Maxi: Base 250km/day=₹7000, Extra @₹24/km, Bata=₹1000/day
```

### Local Packages
```text
4hr-40km: Sedan=₹1300, SUV=₹2000, Maxi=₹3500
5hr-50km: Sedan=₹1550, SUV=₹2700, Maxi=₹3500
... through 12hr-120km: Sedan=₹3300, SUV=₹4700, Maxi=₹7000
```

---

## Phase 5: Date Picker Verification

The date picker implementation in Hero.tsx appears correct:
- Uses `new Date(pickupDate + 'T00:00:00')` to avoid timezone offset issues
- Formats output as `YYYY-MM-DD` correctly
- Browser testing confirmed it works

**No changes needed** - the date picker is functioning correctly.

---

## Summary of Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| Database Migration | Create | 3 new tables with RLS |
| `src/components/admin/pricing/AirportTransferSlabsManager.tsx` | Create | Manage airport slabs |
| `src/components/admin/pricing/OutstationPricingManager.tsx` | Create | Manage outstation rates |
| `src/components/admin/pricing/LocalPackagePricingManager.tsx` | Create | Manage local packages |
| `src/hooks/usePricingEngine.tsx` | Modify | Load from database |
| `src/pages/AdminSettings.tsx` | Modify | Add new components |

---

## Technical Notes

- All new tables will have public SELECT access for pricing calculations
- Admin-only INSERT/UPDATE/DELETE via RLS policies using `has_role()` function
- Fallback to hardcoded values if database returns empty (backward compatibility)
- TypeScript types will be auto-generated in `types.ts` after migration
