#!/usr/bin/env python3
import uvicorn
import os

if __name__ == "__main__":
    # Set environment variable for development
    os.environ["NODE_ENV"] = "development"
    
    # Run FastAPI server with Vite integration
    uvicorn.run(
        "server.main:app",
        host="0.0.0.0",
        port=5000,
        reload=True,
        reload_dirs=["server", "client"]
    )