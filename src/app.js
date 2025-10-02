// Simple Node.js Application for DORA Testing
// This app demonstrates a simple service that can be "deployed"

const greeting = () => {
    console.error('Hello from DORA Test App!');
    console.error(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.error(`Version: 1.0.0`);
};

// Run the app
greeting();

module.exports = { greeting };

// Add logging functionality
const log = (msg) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ${msg}`);
};

log('Application started with logging');
// Critical fix for production issue
