# AI Phishing Detection Platform - Integration Test Guide

## Complete App Setup & Testing

### 1. Prerequisites

- MongoDB running on localhost:27017
- Node.js installed
- Python 3.x with venv support

### 2. Setup Instructions

#### Backend Setup:

```bash
cd backend
npm install
# .env file already created with:
# MONGO_URI=mongodb://localhost:27017/phishingdb
# PORT=4000
# ML_SERVICE_URL=http://localhost:5000/predict
node server.js
```

#### ML Model Setup:

```bash
cd ml-model
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Mac/Linux
pip install flask scikit-learn pandas joblib
python train_model.py  # Creates phishing_model.pkl
python model.py        # Starts ML service on port 5000
```

#### Frontend Setup:

```bash
cd frontend
npm install
# .env file already created with REACT_APP_DEMO_MODE=true
npm start              # Starts on port 3000
```

### 3. Testing Flow

1. **Open Browser**: http://localhost:3000
2. **Demo Mode**: App should load without login (demo mode enabled)
3. **Test URL Check**:
   - Enter: `http://192.168.1.1/login`
   - Click "Check"
   - Should see "⚠️ Phishing Detected!" (red box)
4. **Test Safe URL**:
   - Enter: `https://google.com`
   - Should see "✅ Safe Website" (green box)
5. **Check MongoDB**: Open MongoDB Compass → phishingdb → checks collection
6. **View Stats**: Dashboard pie chart should update after checks
7. **View History**: History table should show past URL checks

### 4. MongoDB Storage Verification

Each URL check creates a document like:

```json
{
  "_id": ObjectId("..."),
  "url": "http://192.168.1.1/login",
  "prediction": "Phishing",
  "probability": 85.5,
  "userId": "demo",
  "createdAt": ISODate("2025-01-27T...")
}
```

### 5. Optional: Enable Supabase

To enable real authentication:

1. Create Supabase project at https://supabase.com
2. Update `frontend/.env`:
   ```
   REACT_APP_SUPABASE_URL=your_project_url
   REACT_APP_SUPABASE_KEY=your_anon_key
   REACT_APP_DEMO_MODE=false
   ```
3. Restart frontend

### 6. Features Included

✅ **URL Phishing Detection**: Real-time ML prediction
✅ **MongoDB Storage**: All checks saved to database
✅ **Statistics Dashboard**: Pie chart showing phishing vs safe counts
✅ **History Table**: Recent URL checks with timestamps
✅ **Modern UI**: Clean, responsive design with color-coded results
✅ **Demo Mode**: Works without Supabase setup
✅ **Confidence Scores**: ML model returns prediction confidence
✅ **Error Handling**: Graceful fallbacks for service failures

### 7. Troubleshooting

- **404 errors**: Ensure all 3 services are running (frontend:3000, backend:4000, ml:5000)
- **CORS errors**: Backend has CORS enabled for localhost:3000
- **MongoDB errors**: Check MongoDB is running and accessible
- **Empty stats/history**: Make at least one URL check to populate data
