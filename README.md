# Tech Takeovers

The Tech Takeovers website is a Next.js application exported as static files and hosted on AWS S3, with AWS CloudFront serving the site. The public website is [techtakeovers.com](https://techtakeovers.com/); the domain is registered with Namecheap.

## Requirements

- Node.js compatible with Next.js 15
- npm
- AWS CLI configured with permission to upload to the site bucket (for deployment)

## Local Development

Install the project dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page is implemented in `app/page.tsx`.

## Build and Deploy

The app uses Next.js static export (`output: "export"`). A successful production build writes the complete static site to `out/`; S3 serves these files and CloudFront distributes them. No Next.js server is needed in production.

### 1. Install and build

From the project root, install the locked dependencies and create a fresh export:

```bash
npm ci
npm run build
```

Check that the main export files exist before uploading:

```bash
test -f out/index.html && test -f out/404.html && test -d out/_next
```

If the build fails or the check fails, do not deploy. `out/` is generated output; always rebuild after changing source files instead of uploading an old export.

### 2. Check AWS access and preview changes

The commands below use the AWS CLI `default` profile. Confirm it points to the intended AWS account and has permission to write to the bucket:

```bash
aws sts get-caller-identity --profile default
```

Preview which files would be uploaded or replaced:

```bash
aws s3 sync out/ s3://techtakeovers.com/ --profile default --dryrun
```

Review the output before proceeding. This copies the **contents** of `out/` to the bucket root, which is required because exported pages refer to assets using root-relative `/_next/...` paths.

### 3. Upload the export

After reviewing the dry run, upload the files:

```bash
aws s3 sync out/ s3://techtakeovers.com/ --profile default
```

Do not add `--delete` unless the target bucket or prefix is dedicated to this site and you intend to remove remote objects that are absent from the local export. Keep the bucket's existing origin access and public-access configuration; do not add `--acl public-read` unless the hosting architecture explicitly requires it. Use an AWS CLI profile or IAM role for credentials; never store credentials in this repository.

### 4. Refresh CloudFront

S3 upload does not clear CloudFront's cache. Invalidate the distribution serving `techtakeovers.com`, replacing `YOUR_DISTRIBUTION_ID` with its ID:

```bash
aws cloudfront create-invalidation \
	--distribution-id YOUR_DISTRIBUTION_ID \
	--paths "/" "/index.html" "/404.html" \
	--profile default
```

The exported HTML references hashed Next.js assets, which normally have new URLs after a build and can stay cached. If the deployment changes an asset at the same URL or the page still appears stale, invalidate `/*` instead.

CloudFront should use `index.html` as its default root object and return the exported `404.html` for missing pages with an appropriate 404 status.

### 5. Verify the deployment

Check that the public site responds, then open it in a browser and confirm the page and interactions:

```bash
curl -I https://techtakeovers.com/
```

If the page is stale, check the invalidation status and confirm the CloudFront distribution points to the expected S3 bucket. You can compare the deployed object listing with the export using:

```bash
aws s3 ls s3://techtakeovers.com/ --recursive --profile default
```

## Observed S3 Deployment

An `aws s3 ls s3://techtakeovers.com --recursive --profile default` listing provided on 2026-11-27 showed the expected static-export structure: `index.html`, `404.html`, `index.txt`, and `_next/static/` JavaScript, CSS, font, and manifest assets. The listed S3 objects had last-modified timestamps from 2025-07-28.

That bucket listing showed Next.js build ID `yp_-hg7DtKQTkZRvYYsnY` and page chunk `page-a4621564e2bda49d.js`. The current local `out/` has the same build ID and page chunk name, and its visible page content matches the source and the observed live page. This is strong evidence that the local export corresponds to the S3 deployment snapshot, though matching names alone do not prove every object is byte-for-byte identical. A bucket listing does not show whether CloudFront is serving cached objects; invalidate the relevant distribution paths after deployment when needed.

## Hosting Details

- Domain registrar: Namecheap
- Origin storage: AWS S3
- CDN: AWS CloudFront
- Deployment artifact: `out/`
- Rendering model: static export; no Next.js server is required at runtime

The page also references an image hosted by `static.readdy.ai` and Remix Icon CSS hosted by `cdnjs.cloudflare.com`. Those resources are external to the S3 export and must remain reachable for the corresponding content or styling to load.