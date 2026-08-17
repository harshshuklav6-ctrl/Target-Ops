---
name: Local Expo backend
description: Environment-specific requirements for running the Android Expo client against a local API.
---

For local Android Expo runs, `10.0.2.2` is the Android emulator’s mapping to the host machine; it is not expected to resolve to the host API from ordinary shell processes. The API must be running separately with an explicit `PORT`, and the configured database must have the application tables before seeded demo login can succeed.

**Why:** The imported project can start Metro independently from its API and may contain schema definitions without an applied migration, which otherwise leaves sign-in waiting or returning a generic server error.

**How to apply:** Start the API workflow alongside Expo for local mobile testing, verify the API port and schema before debugging the sign-in UI, and preserve the emulator-specific API URL for Android.