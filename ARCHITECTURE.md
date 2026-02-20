# Frontend Architecture

## Folders

- `pages/` → Each major section (admin, user)
- `components/` → Reusable UI pieces
- `api/` → Axios wrappers for backend endpoints
- `context/` → Global contexts (auth, errors)
- `hooks/` → Custom hooks (useUsers, useExams, etc.)

## Patterns

### Modal Forms

- All create/edit actions use modal
- No inline editing inside table row

### Navigation

- Protected routes use `ProtectedRoute`
- Admin and User layouts are separate

## State Management

- Local state for page-level screens
- Context for global (auth, errors)

## API Integration

- API calls use a central `api/axios.js`
- Errors propagate via global error event
