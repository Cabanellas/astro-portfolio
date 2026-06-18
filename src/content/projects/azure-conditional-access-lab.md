---
title: "Azure Conditional Access Lab"
summary: "A reproducible Conditional Access policy set covering baseline MFA, device compliance, risk-based controls and break-glass exclusions."
category: "Identity Policy"
role: "IAM Engineer"
date: 2025-01-01
stack: ["Entra ID", "Conditional Access", "Identity Protection", "Intune", "Terraform"]
featured: false
order: 4
draft: false
---

## Architecture

```mermaid
flowchart TB
  SI["Sign-In Event"] --> CAE["Conditional Access Engine"]
  subgraph Signals
    UG["User / Group"]
    APP["Application"]
    LOC["Location"]
    DEV["Device State"]
    RISK["User & Sign-In Risk"]
  end
  Signals --> CAE
  CAE -->|grant| GRANT["Access + MFA / Compliant Device"]
  CAE -->|block| DENY["Access Denied"]
  CAE -->|session| SESS["Session Controls"]
```
<!-- Diagram reconstructed from the source node labels — adjust edges to match your real flow. -->

## Overview

Codified a 12-policy Conditional Access baseline that covers the most common attack paths: legacy authentication, unmanaged devices, risky sign-ins and admin-tier elevation.

Each policy is delivered via Terraform with a paired report-only twin so changes can be observed in production before being enforced.

## Policy set

1. P01 — Block legacy authentication (global).
2. P02 — Require MFA for all users.
3. P03 — Require compliant or hybrid-joined device for Microsoft 365.
4. P04 — Block sign-ins from high-risk locations.
5. P05 — Require phishing-resistant MFA for admin roles.
6. P06 — Sign-in risk: medium → MFA, high → block.
7. P07 — Session: persistent browser disabled on unmanaged devices.
