# File Upload with Express & Multer

A basic Express.js app that uses Multer to upload files. It supports both single and multiple file uploads.

## Features

- Single file upload
- Multiple file upload (max 5 files)
- Only images (jpg, jpeg, png, gif) and pdf allowed
- Max file size 5MB
- Uploaded files saved in the `uploads` folder with a unique name
- Simple HTML page to test the upload

## Installation

```bash
git clone <your-repo-link>
cd multer-file-upload
npm install
npm start
```

Then open `http://localhost:3000` in the browser.

For development with auto restart:

```bash
npm run dev
```

## API Routes

| Method | Route | Field name | Description |
|--------|-------|------------|-------------|
| POST | `/upload/single` | `file` | Upload one file |
| POST | `/upload/multiple` | `files` | Upload up to 5 files |

Send the request as `form-data`. In Postman, choose Body → form-data, set the key type to File, and use the field name shown above.

## Tech Used

- Node.js
- Express.js
- Multer
