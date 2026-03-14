# AI-Powered Low-Light Image Enhancer

An AI-driven web application that enhances low-light or noisy images, improving visibility and color balance while preserving details.

## 🚀 Quick Start Guide

This guide is designed for absolute beginners to get the project running without errors.

### Prerequisites

Before you start, make sure you have the following installed on your computer:

1.  **Python (v3.8 or higher)**
    *   Check by running: `python --version`
    *   Download: [python.org](https://www.python.org/downloads/)
2.  **Node.js (v18 or higher)**
    *   Check by running: `node -v`
    *   Download: [nodejs.org](https://nodejs.org/)

---

### 🏗️ Architecture

```
Browser (Next.js)  →  FastAPI proxy (localhost:8000)  →  Kaggle Notebook (via ngrok)
```

The FastAPI backend acts as a **proxy**: the frontend never talks directly to Kaggle. This means you can change the ngrok URL in one place without redeploying the frontend.

---

### 🛠️ Installation

Follow these steps one by one.

#### 1. Setup the Backend (FastAPI Proxy)

Open your terminal and navigate to the project root folder.

```bash
# Install required Python libraries for the backend proxy
pip install -r backend/requirements.txt
```

*Tip: If `pip` doesn't work, try `pip3`.*

Then, configure the Kaggle ngrok URL:

```bash
# Create the backend config file from the example
copy backend\.env.example backend\.env      # Windows
# cp backend/.env.example backend/.env      # Mac / Linux
```

Open `backend/.env` and set your ngrok URL:

```
KAGGLE_NGROK_URL=https://xxxx-xx-xx-xx-xx.ngrok-free.app
ALLOWED_ORIGINS=http://localhost:3000
```

> **How to get the ngrok URL:** Run your Kaggle notebook that starts the FastAPI server with ngrok. The notebook will print a URL like `https://xxxx.ngrok-free.app`. Paste that as `KAGGLE_NGROK_URL`. Every time the Kaggle session restarts, update this value.

#### 2. Setup the Frontend (User Interface)

Open a new terminal window and run:

```bash
# Go to the frontend folder
cd frontend

# Install the necessary Node.js packages
npm install
```

The frontend already has a `.env.local` file pointing to `http://localhost:8000` (the local FastAPI proxy). No changes needed.

---

### ▶️ How to Run the App

You need to run both the backend and frontend at the same time.

#### Step 1: Start the Kaggle Notebook

Open your Kaggle notebook and run all cells. Wait until you see the ngrok URL printed out. Copy that URL into `backend/.env` as `KAGGLE_NGROK_URL`.

#### Step 2: Start the FastAPI Backend Proxy

In the project root folder:

```bash
python run.py
```

You should see: `Uvicorn running on http://0.0.0.0:8000`

Verify it works by visiting: http://localhost:8000/health

#### Step 3: Start the Frontend

In your **frontend** folder terminal:

```bash
npm run dev
```

You should see the server is ready at `http://localhost:3000`.

---

### 🌐 Accessing the App

Once both servers are running, open your web browser and go to:

👉 **http://localhost:3000**

You can now upload images and see the enhancement results!

---

### ❓ Troubleshooting

*   **Error: "pip not found"**: Make sure Python is added to your system's PATH during installation.
*   **Error: "npm not found"**: Make sure you installed Node.js.
*   **Backend won't start**: Check if port 8000 is already in use. You may need to stop other python processes.
*   **Frontend won't start**: Check if port 3000 is in use.
*   **Issues with packages**: If `npm install` fails, try deleting the `node_modules` folder and `package-lock.json` file inside `frontend`, then run `npm install` again.

### ✨ Features

*   **Upload**: Drag and drop low-light images.
*   **Enhance**: AI automatically improves brightness and clarity.
*   **Compare**: Slide to see the difference between Before and After.
*   **Download**: Save the enhanced image.

### 📜 Credits

This project uses advanced deep learning models to process images.