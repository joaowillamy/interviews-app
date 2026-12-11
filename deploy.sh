#!/usr/bin/env bash
set -euo pipefail

BUCKET="bia-bucket-s3-will"
REGION="us-east-2"

echo "▶ Building..."
npm run build

echo "▶ Uploading to s3://$BUCKET..."
aws s3 sync dist/ "s3://$BUCKET" \
  --region "$REGION" \
  --delete \
  --cache-control "public, max-age=31536000, immutable" \
  --exclude "index.html"

# index.html sem cache para que o browser sempre pegue a versão mais nova
aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --region "$REGION" \
  --cache-control "no-cache, no-store, must-revalidate" \
  --content-type "text/html"

echo ""
echo "✅ Deploy concluído!"
echo "🌐 http://$BUCKET.s3-website-$REGION.amazonaws.com"
