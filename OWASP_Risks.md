
# TripCare – OWASP Top 10 Security Risks

## Introduction

Security is important for TripCare because the application accepts user information and stores consultation requests. The following risks describe potential security problems and the steps used to reduce them.

### 1. Broken Access Control
Unauthorized users could attempt to view or change private consultation requests.

**Protection:** Administrator authentication protects the API routes used to view, update, and delete consultation records.

### 2. Cryptographic Failures
Sensitive information could be exposed if database credentials are shared or transmitted insecurely.

**Protection:** Database credentials are stored in environment variables and excluded from GitHub using `.gitignore`. HTTPS will be used when the application is deployed.

### 3. Injection
Malicious input could be submitted through forms or API requests.

**Protection:** Server-side validation checks submitted information, and Mongoose handles database queries.

### 4. Insecure Design
An application may expose unnecessary information or collect more data than it needs.

**Protection:** TripCare collects only general contact and consultation request information. Users are instructed not to submit medical records or sensitive health details.

### 5. Security Misconfiguration
Incorrect server settings could expose application information.

**Protection:** Helmet is used to add security-related HTTP headers. Environment variables are used for configuration.

### 6. Vulnerable and Outdated Components
Outdated software packages may contain known security vulnerabilities.

**Protection:** Project dependencies are installed through npm and should be reviewed and updated regularly.

### 7. Identification and Authentication Failures
Weak administrator credentials or missing authentication could allow unauthorized access.

**Protection:** Administrator credentials are stored in environment variables, and protected API routes require authentication.

### 8. Software and Data Integrity Failures
Unauthorized or unexpected changes to application data could affect its reliability.

**Protection:** Server-side validation and controlled API operations help prevent invalid updates to consultation records.

### 9. Security Logging and Monitoring Failures
Without useful error information, problems may be difficult to identify.

**Protection:** The server logs errors from database and API operations to help with troubleshooting.

### 10. Server-Side Request Forgery (SSRF)
An application could be tricked into making requests to unauthorized internal or external resources.

**Protection:** TripCare does not currently accept user-provided URLs or make server-side requests based on submitted URLs.

## Conclusion

TripCare uses several basic security practices, including administrator authentication, input validation, environment variables, security headers, and rate limiting. These protections reduce common risks, but the application still requires testing and security review before real-world use.
