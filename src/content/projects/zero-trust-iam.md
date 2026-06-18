---
title: "Zero Trust IAM for a Hybrid Cloud"
summary: "Designed conditional access and least-privilege across Entra ID + AWS."
role: "Lead IAM Engineer"
stack: ["Entra ID", "AWS IAM", "Terraform", "Okta", "SAML/OIDC"]
repo: "https://github.com/you/zero-trust-iam"
featured: true
order: 1
date: 2026-02-10
draft: false
---

## Context
One or two sentences on the org and the starting state.

## Problem
What was risky, broken, or manual.

## Approach
- The key decisions you made
- Why you chose them over alternatives

## Architecture
```mermaid
sequenceDiagram
  participant U as User
  participant IdP as Identity Provider
  participant App as Protected App
  U->>IdP: Authenticate (MFA)
  IdP-->>U: Signed token (OIDC)
  U->>App: Request + token
  App->>IdP: Validate claims
  App-->>U: Access granted (least privilege)
```

## Outcome
Quantify it: "Cut standing admin access by 90%; access reviews went from days to hours."
