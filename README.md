# BeeGuard – Smart Health Monitoring for Bee Colonies

BeeGuard is a student project prototype for organizing hive records, reviewing sample environmental readings, tracking alerts, and using an AI assistant to interpret readings.

## Requirements
- Node.js 20 LTS (or a compatible current LTS)
- npm
- VS Code

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Optional Gemini AI
Create a Gemini API key from Google AI Studio and place it in `.env.local`:
```env
GEMINI_API_KEY=your_key_here
```
Restart the development server after changing environment variables. The key is used only by the server route and must not be committed to GitHub. Without a key, the analyzer uses a built-in demo analysis.

## Features
- Dashboard with hive and alert summaries
- Hive creation, viewing and deletion
- Sample temperature, humidity, weight and activity readings
- AI-assisted interpretation endpoint
- Alerts and review status
- CSV export
- Responsive sidebar and layouts
- Context API state management and localStorage persistence

## Important prototype limitations
- Sensor readings are simulated; no ESP32 or physical sensor is connected.
- Data is stored in browser localStorage, not a shared cloud database.
- No login, roles, or multi-user access are implemented.
- AI output is decision support, not a disease diagnosis. Sensor readings cannot independently confirm Varroa mites or foulbrood.
- The demo data is illustrative and should not be used for real colony-health decisions.

## Suggested next milestones
1. Connect a real sensor device and authenticated telemetry API.
2. Replace localStorage with a database such as PostgreSQL/Supabase.
3. Add authentication and role-based access.
4. Add validated historical trends and exportable inspection records.
5. Test AI prompts with domain experts and trusted beekeeping references.
