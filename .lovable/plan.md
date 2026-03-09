

# Populate 25 Remaining District Landing Pages

## Current State

**13 districts DONE** (have content + FAQs): Ariyalur, Chengalpattu, Coimbatore, Erode, Kanchipuram, Madurai, Salem, Tenkasi, Thanjavur, Thoothukudi, Tiruchirappalli, Tirunelveli, Vellore

**25 districts NEED content** (0 content items):

| District | FAQs | Needs FAQs Too? |
|----------|------|-----------------|
| Chennai | 9 | No |
| Thiruvallur | 5 | No |
| Tirupur | 5 | No |
| Cuddalore | 0 | Yes |
| Dharmapuri | 0 | Yes |
| Dindigul | 0 | Yes |
| Kallakurichi | 0 | Yes |
| Kanniyakumari | 0 | Yes |
| Karur | 0 | Yes |
| Krishnagiri | 0 | Yes |
| Mayiladuthurai | 0 | Yes |
| Nagapattinam | 0 | Yes |
| Namakkal | 0 | Yes |
| Nilgiris | 0 | Yes |
| Perambalur | 0 | Yes |
| Pudukkottai | 0 | Yes |
| Ramanathapuram | 0 | Yes |
| Ranipet | 0 | Yes |
| Sivaganga | 0 | Yes |
| Theni | 0 | Yes |
| Thiruvannamalai | 0 | Yes |
| Thiruvarur | 0 | Yes |
| Tirupathur | 0 | Yes |
| Villupuram | 0 | Yes |
| Virudhunagar | 0 | Yes |

## Approach

Insert directly into `tn_location_content` and `tn_location_faqs` tables via database — same method used for the first 10 districts. Also update `meta_description` and `hero_description` for all 25.

**Per district** (5-7 content items each covering):
- Airports/Railway stations (connectivity type)
- Key attractions/temples (attraction type)
- Industrial zones if applicable (industrial type)
- Bus terminals/highways (connectivity type)
- Hotels/stays (hotel type)

**Per district without FAQs** (5-7 FAQs each covering):
- Distance/time from Chennai
- Cab fare estimate
- Vehicle options
- Best route/highway
- Booking process
- Local sightseeing

**Meta updates**: Expand all 25 `meta_description` to 150-160 chars and `hero_description` to 200+ chars with booking-focused text.

## Execution

Due to the volume (~150 content items + ~130 FAQs + 25 meta updates), this will be split into 3-4 database insert batches executed sequentially:

1. **Batch A** (8 districts): Chennai, Thiruvallur, Tirupur, Cuddalore, Dharmapuri, Dindigul, Kallakurichi, Kanniyakumari
2. **Batch B** (9 districts): Karur, Krishnagiri, Mayiladuthurai, Nagapattinam, Namakkal, Nilgiris, Perambalur, Pudukkottai, Ramanathapuram
3. **Batch C** (8 districts): Ranipet, Sivaganga, Theni, Thiruvannamalai, Thiruvarur, Tirupathur, Villupuram, Virudhunagar

Each batch: INSERT content items → INSERT FAQs → UPDATE meta fields.

## No Code Changes

All content goes into existing database tables. The `TNLocationPage.tsx` template already renders everything automatically.

