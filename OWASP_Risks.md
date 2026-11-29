# TripCare – OWASP Top 10 Security Risks

## Introduction

Security is important for TripCare because the application accepts user information and stores consultation requests. This document identifies three OWASP Top 10 security risks that are relevant to TripCare and explains the protections implemented to reduce them.

### 1. Broken Access Control

Unauthorized users could attempt to view, update, or delete private consultation requests.

**Protection:** Administrator authentication using Express Basic Auth protects the API routes used to retrieve, update, and delete consultation records. Administrator credentials are stored in environment variables rather than hardcoded in the application.

### 2. Security Misconfiguration

Incorrect server settings or exposed credentials could create security weaknesses.

**Protection:** TripCare uses Helmet to add security-related HTTP headers, CORS to restrict permitted frontend origins, and Express Rate Limit to limit repeated requests. Database and administrator credentials are stored in environment variables, and `.env` is excluded from GitHub using `.gitignore`. The deployed website uses HTTPS through Render.

### 3. Injection

Malicious or unexpected input could be submitted through the consultation form or API requests.

**Protection:** TripCare uses server-side validation to check submitted information, including input types, email formats, field lengths, treatment selections, and destination selections. Mongoose is used for database operations to help prevent unsafe database queries.

## Conclusion

TripCare implements several security practices to reduce these risks, including administrator authentication, server-side validation, environment variables, security headers, and rate limiting. An npm security audit was also completed and reported zero known vulnerabilities. These protections improve the application's security, but they do not guarantee that every vulnerability has been eliminated. Further security testing and regular maintenance are recommended before using the application in a real healthcare environment.

## Reference

OWASP Foundation. (2025). *OWASP Top 10:2025*. https://owasp.org/Top10/