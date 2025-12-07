#!/usr/bin/env python3
"""
AI-Powered Low-Light Image Restoration and Quality Analyzer
Application Entry Point
"""


if __name__ == '__main__':
    import uvicorn
    # Run the application using uvicorn
    # Reload is enabled for development
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True, app_dir="backend")
