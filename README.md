# Share-IT

Share-IT is a Next.js file workspace backed by Appwrite. Users can sign in, upload and organize files, search their collection, and open file actions from the dashboard.

## Run locally

Use Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Open the URL printed by Next.js. Use `npm run build` for a production build, `npm start` to serve it, and `npm run lint` to check the app.

## Appwrite configuration

Set the Appwrite endpoint, project, database, bucket, users collection, and files collection in `.env.local`:

```dotenv
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://sgp.cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT=
NEXT_PUBLIC_APPWRITE_DATABASE=
NEXT_PUBLIC_APPWRITE_BUCKET=
NEXT_PUBLIC_APPWRITE_USERS_COLLECTION=
NEXT_PUBLIC_APPWRITE_FILES_COLLECTION=
NEXT_APPWRITE_KEY=
```

`NEXT_APPWRITE_KEY` is server-side only. Keep it out of browser code and source control. The project API key needs the `users.read`, `users.write`, `sessions.read`, `sessions.write`, `tokens.write`, `databases.read`, `databases.write`, `collections.read`, `collections.write`, `attributes.read`, `attributes.write`, `indexes.read`, `indexes.write`, `documents.read`, `documents.write`, `buckets.read`, `files.read`, and `files.write` scopes used by the server SDK. Use the endpoint for the project's region; this project's endpoint is in Singapore (`sgp`).

The Appwrite database needs `users` and `files` collections, and storage needs the `shareit-files` bucket. Configure those resources before testing sign-in and uploads.
