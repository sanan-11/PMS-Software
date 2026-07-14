# Guide: Setting Up Automated WhatsApp (Meta Cloud API)

To enable **fully automated background messages** (where the software sends messages without you opening a browser tab), you must use the **Meta Cloud API**. Follow these steps:

---

## Step 1: Create a Meta Developer Account
1. Go to the [Meta for Developers](https://developers.facebook.com/) portal.
2. Log in with your Facebook account and register as a developer.
3. Click **"Create App"**.
4. Select **"Other"** -> **"Business"** as the app type.
5. Give your app a name (e.g., "AuraClinicMessages").

---

## Step 2: Add WhatsApp to Your App
1. On the App Dashboard, scroll down to **"Add a product"**.
2. Find **WhatsApp** and click **"Set up"**.
3. You will be asked to select or create a **Meta Business Account**. Follow the prompts to create one.

---

## Step 3: Get Your Test Credentials (API Setup)
1. In the left sidebar, go to **WhatsApp** -> **API Setup**.
2. Under **"Temporary access token"**, you will see a long code. This is your `WHATSAPP_TOKEN`.
   * *Note: Temporary tokens expire in 24 hours. For permanent use, you must create a System User token in your Business Settings.*
3. Look for **"Phone number ID"**. This is your `WHATSAPP_PHONE_NUMBER_ID`.
4. Look for **"WhatsApp Business Account ID"**. This is your `WABA_ID`.

---

## Step 4: Add These to Your `.env` File
Open `backend/.env` and paste your credentials:

```env
WHATSAPP_TOKEN=your_token_here
WHATSAPP_PHONE_NUMBER_ID=your_id_here
```

---

## Step 5: Configure Message Templates (CRITICAL)
Meta **does not allow** you to send random text messages automatically. You must use **Templates**.

1. Go to **WhatsApp** -> **API Setup** and click the link to **"Create message templates"**.
2. Create a template named `appointment_reminder` (or similar).
3. The content must be approved by Meta (usually takes 1-2 hours).
4. **Important:** Your code in `backend/services/whatsappService.js` must be updated to match the *exact* template name you created.

---

## 💡 Important Recommendation
Setting up the Meta Cloud API can be technical and requires a verified business. 

**I highly recommend using the "Manual WhatsApp" buttons I have already added to your Dashboard.** They work instantly, cost nothing, and don't require any of the complex setup steps above. 

Only use the Meta Cloud API if you want messages to send **automatically in the background** while you are not using the computer.
