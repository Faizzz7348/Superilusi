#!/bin/bash
# Install dependencies for Superilusi Function Table

echo "Installing npm dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ npm install completed successfully!"
    echo ""
    echo "To start the development server, run:"
    echo "  npm run dev"
    echo ""
    echo "Then open http://localhost:3000 in your browser"
else
    echo ""
    echo "❌ npm install failed. Trying with --legacy-peer-deps flag..."
    npm install --legacy-peer-deps
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ npm install completed with --legacy-peer-deps!"
        echo ""
        echo "To start the development server, run:"
        echo "  npm run dev"
    else
        echo ""
        echo "❌ Installation failed. Please check the error messages above."
        exit 1
    fi
fi
