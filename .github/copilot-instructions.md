# Copilot Instructions: Incident Reporting Prototype

## Project Overview
UK Environment Agency incident reporting system built on **GOV.UK Prototype Kit** (v13.16.2). Multi-iteration form-driven application for public reporting of environmental incidents (water pollution, illegal fishing, blockages, smells) and internal staff report management tools.

## Technology Stack
- **Framework**: GOV.UK Prototype Kit 13.16.2 (Express.js wrapper)
- **Templates**: Nunjucks (with govuk-frontend v5.10.2)
- **Styling**: SCSS compiled to CSS
- **Frontend Components**: govuk-prototype-components, autocomplete, location mapping
- **Backend Routing**: Express.js with session-based form flow

## Key Architectural Patterns

### 1. Multi-Iteration Design System
- **Purpose**: Parallel UX research tracks without affecting live code
- **Location**: `app/views/` contains `iteration-01` through `iteration-14`, `version-015`, `version-016`, `mvp-design`, and `current/`
- **Each iteration has**: Own `_routes.js` file, HTML views, and route configuration
- **Convention**: Routes added to main `app/routes.js` as: `router.use('/iteration-XX', require('./views/iteration-XX/_routes'))`
- **Action**: When creating new iterations, replicate folder structure and register route in `app/routes.js`

### 2. Service-First Routing Architecture
The `current/` folder is the active development branch organized by **incident type services**:

```
current/
├── routes/                          # Incident-specific route modules
│   ├── fishing.js                  # Illegal fishing logic
│   ├── waterpollution.js           # Water quality issues
│   ├── blockage.js                 # River/water blockages
│   ├── location.js                 # Shared geolocation handling
│   └── ...
├── routes-rm-mvp/                  # Report Manager MVP (internal staff tool)
├── routes-rm-test/                 # Report Manager Testing variant
└── _routes.js                      # Main orchestrator (1247 lines)
```

**Route Pattern**: Service modules export a function receiving router:
```javascript
// In routes/fishing.js
module.exports = (router) => {
  router.post('/test-reportreason', (req, res) => { ... })
}

// Called from _routes.js
require("./routes/fishing")(router);
```

### 3. Form State Management via Sessions
- **Session Data Source**: `app/data/session-data-defaults.js` (exports mvpreports, testreports)
- **Access**: All form data via `req.session.data['field-name']` (Express session middleware)
- **Validation Errors**: Stored as arrays: `req.session.data.reasonError`, `req.session.data.howknownError`
- **Flash Messages**: Using `connect-flash` middleware (see line 7-11 in `app/routes.js`)

### 4. Conditional Navigation Logic
Routes use **POST handlers with if/else chains** to determine next page:
```javascript
// Example from fishing.js line 10-24
if (whyillegal.length == 1 && whyillegal.includes("Fishing without permission")) {
  res.redirect('outcomes/contactPolice')
} else if (whyillegal.includes("Fishing without a rod licence")) {
  res.redirect('fishing-test/how-do-you-know')
}
```
**Each incident type has its own branching logic**—edit incident-specific route file, not main _routes.js.

### 5. Report Manager Tools (Internal Staff Interfaces)
- **Two Variants**: `routes-rm-mvp/` (MVP) and `routes-rm-test/` (Testing version)
- **Shared Routes**: Both implement same endpoints (e.g., `report--reports`, `report--addcat`, etc.)
- **Allow A/B Testing**: Separate route files let team test UI changes without affecting live MVP
- **Data**: References `app/data/reports.json` and `testreports.json`

### 6. Categorization System
Dynamic tag styling via Nunjucks filter:
```javascript
// app/filters.js
addFilter("tagStyle", (cat) => {
  switch(cat) {
    case "Cat 1": return '<strong class="govuk-tag govuk-tag--red">...'
    // Cat 1-4 and uncategorized states
  }
})
```
**Used in templates**: `{{ incident.category | tagStyle }}`

## Development Workflows

### Start Development Server
```bash
npm run dev          # Watch mode (preferred)
npm run serve        # Serve only
npm run start        # One-time start
```
Server runs on http://localhost:3000 by default (GOV.UK Prototype Kit standard).

### Adding a New Form Page
1. Create `.html` file in `app/views/current/{incident-type}/`
2. Use `{% extends "layouts/main.html" %}` (govuk-frontend layouts)
3. Add POST route in relevant `routes/{incident-type}.js`
4. Follow conditional navigation pattern (if/else on form selection)
5. Store form responses in `req.session.data`

### Adding a New Incident Type Service
1. Create `routes/{new-type}.js` exporting `(router) => { ... }`
2. Create `views/current/{new-type}/` folder with HTML views
3. Register in `app/views/current/_routes.js`: `require("./routes/{new-type}")(router)`
4. Add main entry point in main `_routes.js` if needed

## Critical Files for Understanding Flow
- [app/views/current/_routes.js](app/views/current/_routes.js) - Orchestrates all current services & form branching (1247 lines)
- [app/routes.js](app/routes.js) - Main app router; iteration registration
- [app/filters.js](app/filters.js) - Nunjucks filter definitions (tag styling, formatting)
- [app/data/session-data-defaults.js](app/data/session-data-defaults.js) - Session initialization

## Project-Specific Conventions
- **Template Language**: Nunjucks (not EJS)—uses `{{ }}` for variables, `{% %}` for logic
- **CSS Approach**: SCSS in `app/assets/sass/` with govuk-frontend utilities; avoid inline styles except prototypes
- **Component Library**: Rely on govuk-prototype-components and govuk-frontend (v5.10.2)—don't reinvent form patterns
- **Flash Messages**: Use for success/confirmations via `req.flash('success', message)`
- **No Database**: All data is session-based or JSON files; no persistence layer

## Common Pitfalls
- **Routes not triggering**: Ensure incident-type route module is required in `_routes.js`
- **Form data lost**: Check that field `name` attribute matches `req.session.data` key
- **Styling not applied**: Clear cache; SCSS compilation may be delayed in dev mode
- **Navigation loop**: Verify POST redirect path exists; trace through if/else logic
