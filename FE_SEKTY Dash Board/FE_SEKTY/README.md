# FE SEKTY – Admin Dashboard (React)

React + Vite + React Router version of the original HTML dashboard.
Same look (the original CSS is reused), same pages, same behavior.

## Run

    npm install
    npm run dev

Open the link it prints (usually http://localhost:5173).
Login page: `/login` (any email with "@" and a password of 4+ characters).

## Structure

    src/main.jsx                       standalone entry (BrowserRouter)
    src/dashboard/
      DashboardRoutes.jsx              all routes - mount this in any app
      config.js                        BASE url prefix
      dashboard.css                    original style.css
      components/  Layout (sidebar), Topbar, DataPage (generic table/list), ui, icons
      pages/       Dashboard, Reports, Settings, Login, dataPageConfigs
      data/        sampleData.js  <- replace with API calls later

## Combine with another project

1. Copy the `src/dashboard` folder into the other project's `src`.
2. Install the router if it isn't there: `npm i react-router-dom`
3. Mount it under a path, e.g. in your router:

       import DashboardRoutes from "./dashboard/DashboardRoutes";
       <Route path="/dashboard/*" element={<DashboardRoutes />} />

4. In `src/dashboard/config.js` set `BASE = "/dashboard"` so links match.

Note: `dashboard.css` has global rules (`body`, `h1`, `table`, `.it`, ...). If they
clash with the other project, rename the classes or scope them under `.pg`.

## API contract

The backend contract lives in `docs/openapi.yaml` (OpenAPI 3.0.3, 39 paths).
View it in Swagger Editor / Redoc, or generate a mock server with
`npx @stoplight/prism-cli mock docs/openapi.yaml`.

`src/dashboard/api/client.js` is a ready-made client for it:

    import api from "./dashboard/api/client";
    const { data, stats, total } = await api.drivers.list({ status: "pending", page: 1 });
    await api.drivers.approve(id);

Set the server URL in `.env` (copy `.env.example`). Login stores the JWT and
every call sends `Authorization: Bearer <token>`; errors throw `ApiError`.

The pages still use `data/sampleData.js`. When wiring them up, note the
sample data uses short keys while the API uses full names:

| UI key | API field | | UI key | API field |
|---|---|---|---|---|
| `n` | `name` / `rider.name` | | `s` | `status` (lowercase, snake_case) |
| `e` | `email` | | `r` | `ridesCount` (or `route`, in requests/rides) |
| `p` | `phone` (or `priority`, in complaints) | | `rt` | `rating` |
| `u` | `university` | | `j` / `w` / `t` | `joinedAt` / `createdAt` / `requestedAt` |
| `id` (riders) | `studentIdStatus` | | `st` / `c` | `stars` / `comment` |

## UI updates

- Dashboard styling uses the FE SEKTY cream / deep-green visual language and Poppins typography, following the visual reference from the companion project without copying its application code.
- The left navigation remains independently scrollable; the brand/logo stays pinned at the top while the content area scrolls separately.
- Rider, driver, route, and admin add/edit/view/confirm flows use centered in-app dialogs rather than browser prompt/alert popups.
- The Settings language selector switches the dashboard direction and translated interface labels between English and Arabic.
- Admin profile photo preview is circular and persists locally in the browser for the current demo build.

## Backend handoff

See `docs/API_CONTRACT.md` for the backend integration summary and `docs/openapi.yaml` for the complete OpenAPI contract. Configure `VITE_API_URL` in `.env` before running the frontend. The current data tables still use demo data until the API calls are wired into the page components.
