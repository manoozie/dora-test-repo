// Simple Node.js Application for DORA Testing
// This app demonstrates a simple service that can be "deployed"

const greeting = () => {
    console.log('Hello from DORA Test App!');
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Version: 1.0.0`);
};

// Run the app
greeting();

module.exports = { greeting };

// Add logging functionality
const log = (msg) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${msg}`);
};

log('Application started with logging');
