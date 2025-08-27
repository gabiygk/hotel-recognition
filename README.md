# Hotel Recognition Prototype

This project is a prototype for a hotel image recognition app. It consists of:

- **Mobile App (React Native):** Allows users to upload hotel room photos and metadata.
- **Backend (Node.js/Express):** Receives uploads, stores images and metadata, and provides a placeholder for image recognition.

## Structure

```
hotel-recognition/
  backend/
    server.js
    routes/
      upload.js
    models/
      Room.js
    db.js
    package.json
  mobile-app/
    App.js
    screens/
      UploadScreen.js
      HomeScreen.js
    components/
      ImagePicker.js
    package.json
```

## Setup

### Backend
1. `cd backend`
2. `npm install`
3. `node server.js`

### Mobile App
1. `cd mobile-app`
2. `npm install`
3. Run with Expo or your preferred React Native tool

---

## Features
- Upload hotel room images and metadata
- Store images locally (prototype)
- Placeholder for image recognition (image hash) 