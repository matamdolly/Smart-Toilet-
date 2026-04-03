/**
 * ENVIRONMENT CONFIGURATION
 * In a real-world application, sensitive data like PINs, API Keys, 
 * and Database URIs should be stored securely on a backend using a .env file.
 * This file serves as an accessible configuration mock for our frontend demo.
 */

const CONFIG = {
    // Expected PIN for authentication.
    // In production, authentication must happen strictly on the server.
    USER_PIN: "1234",

    // Example of other config variables you might need later
    API_BASE_URL: "https://api.example.com",
    DEMO_MODE: true
};
