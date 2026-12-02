# Security Specification — Portail UPGC (Korhogo)

## 1. Data Invariants
1. **PII Isolation**: User profiles (`/users/{userId}`) contain personal academic emails and matricules; only the profile owner (`request.auth.uid == userId`) or a verified administrator may read them.
2. **Self-Assigned Role Prevention**: On user creation, `role` is strictly locked to `'student'` unless the caller is already a verified administrator. Users cannot elevate their own role or alter their `uid` or `createdAt` during updates.
3. **Enrollment & Payment Ownership**: An enrollment (`/enrollments/{id}`) or tuition payment (`/tuition_payments/{id}`) cannot be created with another user's `ownerId`, and cannot skip directly to `'valide'` or `'paye'` on client creation.
4. **Master Gate on Collaborative Project Files**: A file in `/cloud_projects/{projectId}/files/{fileId}` cannot exist without a valid existing parent `/cloud_projects/{projectId}` document, and `projectId` must match the path parameter.
5. **Library Referential Integrity**: A reservation in `/library_reservations/{id}` requires `exists(/databases/$(database)/documents/library_catalog/$(incoming().bookId))`.
6. **Temporal Integrity**: All `createdAt` and `updatedAt` timestamps must strictly equal `request.time`.
7. **Strict Query Enforcement**: Every `allow list` rule on private or scoped collections explicitly constrains `resource.data` (`ownerId`, `targetUserId`, `senderId`/`recipientId`/`channelId`) so scraping queries are rejected server-side.

## 2. The "Dirty Dozen" Attack Payloads
1. **Privilege Escalation on Profile Create**: `{ "uid": "<attacker>", "role": "admin", ... }` -> `PERMISSION_DENIED` (role must be `'student'`).
2. **Shadow Field Injection on Profile Update**: `{ ..., "isVerified": true }` -> `PERMISSION_DENIED` (`hasOnly` & `affectedKeys` block extra keys).
3. **PII Blanket Read**: Unauthenticated or non-owner `get('/users/<otherUid>')` -> `PERMISSION_DENIED`.
4. **Email Spoofing Admin Bypass**: Token with `email: 'wonnan@digifemmes.com'` and `email_verified: false` -> `PERMISSION_DENIED`.
5. **Enrollment Identity Spoofing**: `{ "ownerId": "<victimUid>", ... }` -> `PERMISSION_DENIED`.
6. **Enrollment Status Shortcutting**: Creating an enrollment with `status: "valide"` -> `PERMISSION_DENIED`.
7. **Tuition Payment Self-Approval**: Creating a payment with `status: "paye"` -> `PERMISSION_DENIED`.
8. **Terminal State Mutation**: Updating an already `'valide'` enrollment as a student -> `PERMISSION_DENIED`.
9. **Path Variable ID Poisoning**: Writing `/enrollments/../../evil_1500_chars` -> `PERMISSION_DENIED` (`isValidId` regex & size <= 128).
10. **Orphaned Project File Write**: Writing `/cloud_projects/nonexistent/files/f1` -> `PERMISSION_DENIED` (`exists()` parent gate).
11. **Message Sender Impersonation**: Creating `/messages/m1` with `senderId: "<teacherUid>"` -> `PERMISSION_DENIED`.
12. **Timestamp Backdating**: Creating a record with `createdAt: "2020-01-01T00:00:00Z"` -> `PERMISSION_DENIED` (`createdAt == request.time`).
