# AI Email Generator & Sender

This project is a full-stack AI-powered email tool that lets users:

- Input a custom prompt
- Generate a professional email (subject + HTML body) using GPT-3.5
- Edit the email before sending
- Send it to multiple recipients using Resend’s email API

The goal was to design and build a working, polished prototype within a limited time (1–2 hours), and to demonstrate frontend, backend, and API integration skills effectively.

---

## 🌐 Live Demo

- **Frontend**: https://ai-email-sender-xi.vercel.app  
- **Backend**: https://ai-email-sender-jcxa.onrender.com

*(Note: Render and Vercel free tiers may introduce cold start latency)*

---

## 🧩 Features

- Prompt-based email generation using OpenAI GPT-3.5
- JSON-parsed output (subject and HTML body separated)
- In-place editing of generated email
- Support for multiple recipient inputs with validation
- HTML emails sent through [Resend](https://resend.com/) (with domain verification)
- Responsive UI with form validation and error handling

---

## 🛠️ Tech Stack

| Layer        | Stack                            |
| ------------ | -------------------------------- |
| Frontend     | React                            |
| Backend      | Node.js + Express                |
| AI Email     | OpenAI Chat Completions (gpt-3.5-turbo) |
| Email Sending| Resend API                       |
| Deployment   | Vercel (frontend), Render (backend)

---

## 🧠 Implementation Overview

### 1. Email Generation (`/generate-email`)
- Prompt is sent to OpenAI’s chat model with structured instructions
- Response is expected in a strict JSON format:
  ```json
  {
    "subject": "Your subject",
    "body": "<p>HTML content here</p>"
  }
- This JSON is parsed server-side and the subject and body are sent back to the frontend separately.
- The frontend displays the subject and body in editable input and rich-text fields.```
### 📤 Email Sending

The backend uses the [Resend](https://resend.com) API to send emails. The process involves:

- Accepting a list of recipient emails from the frontend.
- Generating a personalized email (subject and HTML body) using OpenAI.
- Iterating through each recipient to send individual emails (due to Resend's free-tier limit of 1 recipient per request).
- Sending emails with HTML content using Resend’s official SDK.

---

### 🔐 Environment Variables

#### Backend (`.env`)
```env
OPENAI_API_KEY=your-openai-key
RESEND_API_KEY=your-resend-key
MAIL_FROM_EMAIL=your-verified@domain.com
```

#### Frontend (`.env`)
```env
VITE_API_BASE=https://your-backend-url.onrender.com
```
These are configured using environment files during local development and set via dashboards on Vercel (frontend) and Render (backend) during deployment.

---

### 🚀 Deployment Details

- **Frontend**:  
  Deployed on [Vercel](https://vercel.com)  
  - React + Vite build  
  - Environment variable `VITE_API_BASE` used to connect to backend  
  - Static assets served from Vercel's edge network

- **Backend**:  
  Deployed on [Render](https://render.com)  
  - Node.js + Express  
  - Resend and OpenAI keys secured via Render's environment variable settings  
  - CORS configured to allow only frontend origin

---

### ⚠️ Limitations

- **Resend Free Tier**: Only allows sending emails to verified or internal recipients, which restricts real-world usage in demo mode.
- **CORS Restrictions**: CORS is locked to one frontend origin for security. Any mismatch will cause preflight failure.
- **Cold Starts**: Render’s free tier may introduce ~15s cold start delays when the server is idle.
- **Email Formatting**: AI-generated HTML might need further refinement for enterprise-grade email clients.
- **No Authentication**: The app does not include user authentication; it's a public prototype.

---

### ✨ Key Highlights

- **End-to-End Functionality**: From prompt input to editable, AI-generated email to final send—all working and deployed.
- **Multi-Recipient Support**: Supports clean, chip-style email entry with validation.
- **Robust Error Handling**: Handles malformed input, API failures, and backend errors gracefully.
- **Modern Stack**: Uses GPT-3.5, Resend API, and clean React/Node setup with environment-based configuration.
- **Fully Deployable**: Frontend and backend are deployed, connected, and CORS-protected using environment variables.
---

### 🔍 Assumptions, Technical Limitations & Challenges Faced

#### ✅ Assumptions Made
- **User Input Validity**: It’s assumed that the user will provide a coherent prompt suitable for email generation. The system does not deeply validate semantic intent.
- **Trusted Usage**: No authentication or rate limiting is implemented, assuming usage will be limited and controlled (e.g., in a hiring test/demo context).
- **One-to-One Emailing**: Due to limitations with providers (e.g., Resend and MailerSend), it is assumed that emails can be sent individually rather than bulked. (initally, then switched to bulk with mailersend)
- **Proof of Cocept Build**: Many validations, error boundaries, edge cases checks and proper architecture were intentionally skipped to prioritize rapid prototyping within the limited time frame. 

#### ⚠️ Technical Limitations
- **Free-tier Email API Constraints**:
  - Resend only allows sending to verified domains unless on a paid plan.
  - Earlier attempts with MailerSend and Outlook (Office365) were either blocked by provider policies or required restrictive whitelisting.
- **CORS Configuration**:
  - Only one frontend origin can be allowed for security. During deployment, mismatched origins (e.g., when switching between Vercel previews) can lead to errors.
- **No Persistence**:
  - The application does not store any user data, emails, or prompts.
  - No retry mechanisms or history/logging have been implemented.
- **Cold Start Time**:
  - Since the backend is hosted on a free-tier Render instance, it may take several seconds (~10–15s) to boot after being idle.

#### 🧩 Challenges Faced
- **SMTP Authentication Failures**:
  - Microsoft 365 (Outlook) SMTP required OAuth or disabled basic authentication. Even app passwords failed, and the recipient limit with Mailersend further added development time.
- **Parsing GPT Responses**:
  - When asking GPT to return JSON, occasional formatting issues occurred (`\n` inside string fields, etc.), causing parsing to fail. A prompt update solved this by guiding GPT explicitly.
- **Frontend Production Bugs**:
  - Initially, the React app used `localhost` URLs directly. During deployment, this caused all API calls to fail until proper environment variables were configured.
- **CORS Mismatch**:
  - The backend was hardcoded to allow a specific Vercel preview deployment, which caused production to break until corrected.

---

