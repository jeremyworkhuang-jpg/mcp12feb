### Core Functionality
- **User Authentication:** Users can sign up and log in as either a "Donor" or an "NGO".
- **Donation Listings:**
    - Donors can create listings for items they wish to donate, including a name, description, quantity, and image.
    - Donors can create listings for items they wish to donate without being logged in.
    - The creation form includes fields for the donor's name and email for coordination.
    - Users can browse and search for available donations.
    - Users can browse and search for available donations on the "Find Donations" page.
- **User Dashboard:** A personalized dashboard for users to track their donation activity and impact.
- **Admin Panel:** A dedicated dashboard for administrators to manage users and donation listings.

## Current Task: Content Population and Styling

### Plan
1.  **Populate HTML Content:** Add relevant text and placeholders to all HTML pages to make the application's purpose and functionality clear to users.
    -   `index.html`: Add a hero section, "About Us," and "How It Works" sections.
    -   `create-listing.html`: Add instructional text to the donation form.
    -   `find-donations.html`: Add introductory text for the donation browsing page.
    -   `auth.html`: Add welcoming text and instructions for the login and sign-up forms.
    -   `dashboard.html`: Add context to the user's impact dashboard.
    -   `admin.html`: Add descriptive text for the admin management panel.
2.  **Enhance CSS:** Update the `style.css` file with a more modern and visually appealing design, including:
    -   Importing a modern font from Google Fonts.
    -   Using a more vibrant color scheme.
    -   Adding a subtle background texture.
    -   Implementing improved shadows, transitions, and interactive effects for a more dynamic user experience.
3.  **Create Blueprint:** Create this `blueprint.md` file to document the project and the current development plan.

## Current Task: Allow Anonymous Donation Submissions

### Plan
1.  **Update Create Listing Form:** Modified `create-listing.html` to remove the login dependency and add `donor-name` and `donor-email` fields.
2.  **Update Submission Logic:** Updated `script.js` to handle form submission without requiring user authentication. The donor's contact information is now saved with the donation data.
3.  **Ensure Visibility:** Updated `find-donations.html` to ensure that it has the correct structure to display the listings fetched from Firestore, making submitted donations visible to users.
