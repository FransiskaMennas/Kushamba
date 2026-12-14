# KUSHAMBA - Real Estate Platform

**Your home starts here. Find. Rent. Live. in Namibia.**

A full-stack real estate platform built with HTML, CSS, and JavaScript with an in-built LocalStorage database. Designed specifically for the Namibian property market in Windhoek.

## Features

### 👥 Three User Roles

1. **Property Seekers (Tenants & Buyers)**
   - Browse verified listings
   - Calculate affordability
   - Schedule viewings with safety check-ins
   - Submit digital applications
   - Upload Proof of Payment (POP)
   - Track application status

2. **Agents / Landlords**
   - Complete identity verification
   - List properties with photos/videos
   - Manage viewing requests
   - Review tenant/buyer documents
   - Update property availability

3. **Administrator**
   - Vet and approve agents/landlords
   - Verify new listings
   - Manage bank account details
   - Verify payments against POPs
   - Handle complaints and reports
   - Issue official receipts

### 🔄 Core Workflows

- **Property Discovery**: Advanced filtering by location, price, bedrooms, amenities
- **Interactive Map**: Street-level discovery with privacy protection
- **Viewing Management**: Schedule physical or virtual viewings
- **Digital Applications**: Upload documents securely
- **EFT Payment System**: Direct bank transfers with POP verification
- **Anti-Fraud Protection**: Duplicate POP detection, activity logging

### 🛡️ Security Features

- Strict agent/landlord vetting
- Pre-publication admin moderation
- Centralized bank account management
- Anti-fraud POP detection (duplicate file detection)
- Universal activity history & audit trail
- Complaint & dispute system

## Demo Accounts

### Admin Account
- **Email**: admin@kushamba.com
- **Password**: admin123
- **Access**: Full system access, verify users and properties

### Agent Account (Pre-verified)
- **Email**: agent1@kushamba.com
- **Password**: agent123
- **Access**: List properties, manage viewings

### Property Seeker Account
- **Email**: seeker@kushamba.com
- **Password**: seeker123
- **Access**: Browse, apply, schedule viewings

**Note**: New agents and landlords must upload their ID document during signup and wait for admin verification before listing properties. Additional optional information like NEAB number and company name can be provided by agents.

## Installation & Setup

1. **Download all files** to a folder on your computer:
   - index.html
   - styles.css
   - database.js
   - app.js
   - README.md

2. **Open index.html** in a modern web browser:
   - Google Chrome (recommended)
   - Mozilla Firefox
   - Microsoft Edge
   - Safari

3. **No server required!** The application runs entirely in your browser using LocalStorage as the database.

## How to Use

### For Property Seekers

1. **Browse Properties**
   - Visit the homepage
   - Use the search bar or filters
   - Click on any property to view details

2. **Create Account**
   - Click "Sign Up"
   - Fill in your details
   - Choose "Property Seeker" as role

3. **Schedule Viewing**
   - Login to your account
   - Find a property you like
   - Click "Schedule Viewing"
   - Choose date, time, and viewing type

4. **Apply for Property**
   - Click "Apply Now" on property details
   - Upload required documents
   - Submit application

5. **Track Applications**
   - Go to your profile/dashboard
   - View application status
   - Upload payment proof when requested

### For Agents/Landlords

1. **Register as Agent/Landlord**
   - Sign up with role "Agent" or "Landlord"
   - **Upload required document**:
     - **ID document** (Namibian ID or Passport) - Required for all users
     - **Optional for Agents**: NEAB registration number, Company name
   - Wait for admin verification (typically 24-48 hours)
   - You will receive a notification once approved

2. **List Property** (After Verification)
   - Login to your dashboard
   - Click "Add New Property"
   - Fill in property details
   - **Upload minimum 3 property images** (required, max 10)
   - Add amenities and utilities information
   - Submit for admin approval

3. **Manage Viewings**
   - View viewing requests in dashboard
   - Confirm or reschedule appointments

4. **Review Applications**
   - Check applicant documents
   - Approve or request more information

### For Administrators

1. **Login as Admin**
   - Use admin credentials
   - Access admin dashboard

2. **Verify New Users** (Priority)
   - Review pending agent/landlord registrations
   - Check uploaded ID documents
   - Review optional info (NEAB number, company name for agents)
   - Approve or reject with reason
   - Users receive notification of decision

3. **Approve Properties**
   - Review pending property listings
   - Verify photos (minimum 3 required) and details
   - Approve or reject

4. **Verify Payments**
   - Check uploaded POPs
   - Cross-reference with bank statements
   - Approve or reject payments

5. **Handle Complaints**
   - Review reported issues
   - Investigate and resolve
   - Take action on fraudulent accounts

## Database Structure

The application uses LocalStorage with the following collections:

- **users**: All user accounts (seekers, agents, landlords, admins)
- **properties**: Property listings
- **viewings**: Scheduled viewings
- **applications**: Rental/purchase applications
- **invoices**: Payment invoices
- **payments**: Payment records with POPs
- **complaints**: User complaints and reports
- **activityLog**: Complete audit trail
- **notifications**: User notifications
- **favorites**: Saved properties
- **savedSearches**: User search preferences
- **bankAccount**: Company bank details (locked)

## Key Features Explained

### 1. Document Verification System
- **All Users**: Must upload ID document during registration
- **Optional for Agents**: NEAB registration number and company name
- **Admin Review**: All agent/landlord registrations reviewed before account activation
- **Property Images**: Minimum 3 images required per listing (max 10)

### 2. Property Filtering
- Location (Windhoek suburbs)
- Price range
- Property type (flat, house, room)
- Bedrooms, bathrooms
- Amenities (parking, WiFi, pool, etc.)

### 3. Cost Transparency
- Monthly rent clearly displayed
- Deposit requirements
- Utility costs breakdown
- Municipal rates
- No hidden fees

### 4. Safety Features
- Verified listings only
- Agent verification with document checks
- Safety check-in for viewings
- Secure document storage
- Payment verification

### 5. Payment System
- Unique payment reference codes
- Locked company bank account
- POP upload system
- Admin verification workflow
- Duplicate detection
- Automated receipts

### 6. Anti-Fraud Protection
- Mandatory document upload for all users
- Duplicate POP detection (file hashing)
- Activity logging
- Complaint system
- Admin moderation
- Verification requirements

## Windhoek-Specific Features

- **Local Suburbs**: Klein Windhoek, Ludwigsdorf, Pioneerspark, Eros, Olympia, etc.
- **Utility Info**: Prepaid electricity, municipal water, solar options
- **Distance Filters**: Proximity to UNAM, NUST, CBD, hospitals, malls
- **Namibian Currency**: N$ (Namibian Dollar)
- **Local Context**: NEAB registration for agents

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Database**: LocalStorage API
- **Icons**: Font Awesome 6
- **Responsive**: Mobile-friendly design
- **No Dependencies**: Pure vanilla JavaScript
- **Browser Storage**: ~5-10MB LocalStorage capacity

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Customization

### Adding Sample Properties

Edit `database.js` and add properties to the `setupDefaultData()` function.

### Changing Colors

Edit `styles.css` and modify the `:root` CSS variables:
```css
:root {
    --primary-color: #1E5FCC;
    --secondary-color: #0D47A1;
    /* etc. */
}
```

### Adding Features

The modular structure makes it easy to add features:
- **database.js**: Add new database methods
- **app.js**: Add new functionality
- **index.html**: Add new UI components
- **styles.css**: Add new styles

## Limitations

- LocalStorage is limited to ~5-10MB
- Data is stored locally (not shared between devices)
- No real file uploads (simulated)
- No real email notifications
- No actual payment processing
- For demonstration purposes only

## Future Enhancements

- Backend API integration
- Real database (PostgreSQL/MongoDB)
- File upload functionality
- Email notifications
- SMS alerts
- Real payment gateway
- Mobile apps (iOS/Android)
- Advanced analytics
- AI property matching
- Virtual tour integration

## Support

For issues or questions, refer to the code comments or contact the development team.

## License

This is a demo/prototype application. All rights reserved.

---

**KUSHAMBA** - Simplifying property rental and sales in Namibia 🇳🇦

*Find. Rent. Live. in Namibia.*
