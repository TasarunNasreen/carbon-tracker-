# EcoPulse

A short, responsive EcoPulse product demo built with plain HTML, CSS, and JavaScript.

## Run locally

```powershell
cd ecopulse
python server.py
```

Open `http://localhost:8080`.

## Deploy to Google Cloud Run

With the Google Cloud CLI installed and authenticated:

```powershell
cd ecopulse
.\deploy.ps1 -ProjectId YOUR_GCP_PROJECT_ID
```

The command builds the container, deploys it to `asia-south1`, and prints the public HTTPS URL.

## Deploy to Vercel

```powershell
vercel --prod

```
vercel website : https://ecopulse-beige.vercel.app/
