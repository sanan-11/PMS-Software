# AuraPMS: Full Installation & Setup Guide

Follow these steps to set up and run the **AuraPMS** (Patient Management System) on your local machine or server.

---

## 1. Prerequisites
Before starting, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (Local installation or a MongoDB Atlas account)

---

## 2. Environment Configuration
You need to configure the backend to connect to your database and external services.

1. Navigate to the `backend` folder.
2. Create a file named `.env` (if it doesn't exist).
3. Fill in the following details:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_random_secure_secret_key

# Cloudinary (Required for Patient Photos)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# WhatsApp Meta API (Optional for Automated Reminders)
WHATSAPP_TOKEN=your_meta_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id

# Google Auth
GOOGLE_CLIENT_ID=473761614656-r4v09ajoe41el5qik77td3j3ge6rlu11.apps.googleusercontent.com
NEXT_PUBLIC_GOOGLE_CLIENT_ID=473761614656-r4v09ajoe41el5qik77td3j3ge6rlu11.apps.googleusercontent.com
```

---

## 3. Database Setup (MongoDB Atlas)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free cluster.
3. Under **Database Access**, create a user with a password.
4. Under **Network Access**, allow IP address `0.0.0.0/0` (for testing).
5. Click **Connect** -> **Connect your application** and copy the connection string into your `.env` file.
   * *Note: If your password has special characters like `@`, replace them with `%40` in the string.*

---

## 4. Cloudinary Setup (For Before/After Photos)
1. Go to [Cloudinary](https://cloudinary.com/).
2. Create a free account.
3. Copy your **Cloud Name**, **API Key**, and **API Secret** from the dashboard into your `backend/.env` file.

---

## 5. First Time Setup (User Accounts)
To create the initial Admin, Doctor, and Receptionist accounts, run the seed script:

1. Open your terminal in the `backend` folder.
2. Run: `node seed.js`
3. This will create:
   - **Admin:** `admin@aura.com` / `password123`
   - **Receptionist:** `reception@aura.com` / `password123`
   - **Doctor:** `doctor@aura.com` / `password123`

---

## 6. How to Run the Software

### Start the Backend
1. Open a terminal in the `backend` folder.
2. Run: `npm install` (only the first time)
3. Run: `npm start` or `node server.js`
4. You should see: `Server running on port 5000` and `MongoDB Connected`.

### Start the Frontend
1. Open a NEW terminal in the `frontend` folder.
2. Run: `npm install` (only the first time)
3. Run: `npm run dev`
4. Open your browser to: `http://localhost:3000`

---

## 7. Troubleshooting
- **Database Error:** Ensure your `MONGO_URI` is correct and your IP is whitelisted on MongoDB Atlas.
- **Photos not uploading:** Ensure your Cloudinary credentials in `.env` are exact.
- **WhatsApp not sending:** If you haven't set up the Meta API, use the **Manual WhatsApp** buttons I added to the Dashboard—they work without any setup!
