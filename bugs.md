clean professional UI/UX bug report tailored exactly to what you pointed out — written the way a frontend lead would document issues when working with tools like kilocode CLI in VS Code.

🧾 ArchivePro – Dark Theme UI Bugs & Layout Issues Report

Environment: VS Code + kilocode CLI
Mode: Dark theme
Scope: Dashboard, Congés, Documents, Add Employee

🟥 ISSUE 1 — Dashboard KPI cards too small (bad visual balance)
📍 Location:

Dashboard → KPI statistics cards

❌ Problem:

The last 5 KPI cards appear visually compressed and undersized relative to:

screen width

text size

importance of metrics

This creates:
• crowded layout
• weak data readability
• poor hierarchy

✅ Expected:

Larger cards

More padding

Balanced grid spacing

📐 Likely cause:
grid-template-columns too tight
fixed width / min-width too small

🔧 Recommended fix:

Use responsive sizing:

min-width: 260px;
padding: 24px;


or auto-fit grid:

grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));

🟥 ISSUE 2 — Dark theme text color not converting (multiple pages)
📍 Locations:

Documents section

Add New Employee form

Congés page

Top bar admin label

❌ Problem:

Some secondary texts remain black/dark instead of switching to white/light.

This breaks:

contrast

accessibility

visual consistency

✅ Expected:

All text should inherit dark theme color tokens.

📐 Likely cause:

Hardcoded colors:

color: #000;
color: #222;


instead of variables.

🔧 Recommended fix:

Use theme variables:

color: var(--text-primary);
color: var(--text-secondary);


or Tailwind:

text-gray-200 dark:text-white

🟥 ISSUE 3 — Document cards too small for content
📍 Location:

Gestion des Documents → file cards

❌ Problem:

File name truncates aggressively

Text feels cramped

Action icons too close

✅ Expected:

Bigger cards with:

more vertical spacing

clearer file hierarchy

🔧 Recommended fix:
min-height: 140px;
padding: 20px;
line-height: 1.5;


Optionally allow 2-line titles.

🟥 ISSUE 4 — Icons misaligned / too distant inside document cards
📍 Location:

Document cards

❌ Problem:

Icons (upload/delete) are:

too far from content

visually floating

not aligned with card grid

✅ Expected:

Icons grouped logically near filename or actions area.

📐 Likely cause:

Excessive margin or absolute positioning.

🔧 Recommended fix:
display: flex;
align-items: center;
gap: 8px;


Keep actions in a compact action bar.

🟥 ISSUE 5 — Add New Employee form text color broken in dark mode
📍 Location:

Ajouter un Nouvel Employé

❌ Problem:

Secondary labels and field text remain dark.

Impact:

Hard to read — breaks dark UI standard.

🔧 Fix:

Same root cause as Issue #2 (hardcoded colors).

🟥 ISSUE 6 — Congés page text color inconsistency
📍 Location:

Gestion des Congés filters & counters

❌ Problem:

Some labels remain black.

✅ Expected:

Unified dark theme palette.

🟥 ISSUE 7 — Admin badge not adapting to dark theme
📍 Location:

Top right navbar → “admin”

❌ Problem:

Text remains dark, low contrast.

🔧 Fix:

Bind to theme color variables.

📊 Root Cause Summary (Engineering View)
Problem	Root Cause
Small cards	Fixed sizing, bad grid config
Dark text	Hardcoded color values
Icon spacing	Poor flex layout
Cramped content	No responsive padding
✅ Best Practice Going Forward (Important)

Since you're using kilocode CLI, structure theming like:

🎯 Use design tokens:
--bg-primary
--bg-card
--text-primary
--text-secondary
--accent


And NEVER hardcode colors.

🏁 Priority Order to Fix

1️⃣ Dark theme color inheritance
2️⃣ Dashboard card resizing
3️⃣ Document card spacing
4️⃣ Icon alignment