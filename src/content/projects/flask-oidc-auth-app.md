---
title: "Flask OIDC Authentication App"
summary: "A reference Flask application that delegates authentication to an OIDC provider with PKCE, refresh tokens and role-based access."
category: "AppSec / Identity"
role: "Application Security Engineer"
date: 2024-01-01
stack: ["Flask", "Authlib", "OIDC", "PKCE", "JWT", "Keycloak"]
featured: false
order: 6
draft: false
---

## Architecture

```mermaid
sequenceDiagram
  participant U as User
  participant B as Browser
  participant F as Flask App
  participant IdP as OIDC IdP
  U->>B: Visit /protected
  B->>F: GET /protected
  F-->>B: 302 -> /authorize (+PKCE challenge)
  B->>IdP: Authorize request
  IdP->>U: Login + MFA
  U->>IdP: Credentials
  IdP-->>B: 302 callback (+ code)
  B->>F: GET /callback (code)
  F->>IdP: Token exchange (code + verifier)
  IdP-->>F: id_token + access_token
  F-->>B: Set session cookie
  B->>F: GET /protected
  F-->>B: 200 + content
```

## Overview

A teaching-grade reference app demonstrating the modern OIDC authorization code + PKCE flow against Keycloak. The repo includes a hardened nginx config, secure cookie strategy and a JWT validation layer.

Roles from the ID token claims are mapped to Flask decorators, so an endpoint protected by `@role('admin')` is enforced consistently across the application.

## Security properties

1. PKCE on the authorization code flow to defeat code interception.
2. ID token signature and issuer verification on every request.
3. Sessions are HttpOnly, SameSite=Lax, Secure, with a sliding inactivity timeout.
4. Refresh tokens rotated and bound to the session identifier.
