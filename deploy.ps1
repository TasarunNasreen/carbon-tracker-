param([Parameter(Mandatory=$true)][string]$ProjectId)
gcloud run deploy ecopulse --source . --project $ProjectId --region asia-south1 --allow-unauthenticated --quiet
