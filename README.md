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

### 🛠️ Installation

Follow these steps one by one.

#### 1. Setup the Backend (Server)

Open your terminal (Command Prompt/PowerShell on Windows, Terminal on Mac/Linux) and navigate to the project folder.

```bash
# Install the required Python libraries
pip install -r requirements.txt
```

*Tip: If `pip` doesn't work, try using `pip3` instead.*

#### 2. Setup the Frontend (User Interface)

Open a new terminal window (or tab) and run the following commands:

```bash
# Go to the frontend folder
cd frontend

# Install the necessary Node.js packages
npm install
```

---

### ▶️ How to Run the App

You need to run both the backend and frontend at the same time.

#### Step 1: Start the Backend

In your main project folder (where `run.py` is located):

```bash
python run.py
```

You should see a message saying the server is running (usually at `http://0.0.0.0:8000`).

#### Step 2: Start the Frontend

In your **frontend** folder terminal:

```bash
npm run dev
```

You should see a message saying the server is ready (usually at `http://localhost:3000`).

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