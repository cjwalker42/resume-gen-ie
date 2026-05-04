# Resume Genie

Resume Genie is a powerful, offline-first resume builder that works both in the browser and as a desktop application. It features Google Gemini AI integration to help you polish your resume and generate tailored cover letters.

## Features

- **Offline-First**: Uses SQLite for data persistence in both the browser (WASM + OPFS) and desktop (Native).
- **Cross-Platform**: Run it as a static website or a native Electron app.
- **AI-Powered**:
  - **Suggest Changes**: Get professional feedback on individual resume entries.
  - **Cover Letter Generation**: Create a full cover letter based on your resume data.
- **Privacy Centric**: Your API key and resume data are stored locally on your machine.
- **Print Optimized**: Export your resume to high-quality PDF directly from the app.
- **Modern UI**: Built with Bootstrap 5 and icons for a clean, responsive experience.

## Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/)

### Install Dependencies

```bash
npm install
```

## Running as a Desktop App (Electron)

To launch Resume Genie as a native desktop application:

```bash
npm start
```

*Note: The first time you run this, you may need to run `npm run rebuild` if the native SQLite module needs to be compiled for your system.*

## Running as a Website

You can run Resume Genie as a static website by serving the `public` directory. You can use any static file server, for example:

```bash
npx serve public
```

Then open your browser to the provided URL (e.g., `http://localhost:3000`).

## Project Structure

- `public/`: Contains the frontend assets (HTML, CSS, JS).
- `main.js`: Electron main process entry point.
- `preload.js`: Electron IPC bridge.
- `public/js/storage.js`: Unified storage abstraction layer for SQLite.
- `public/js/components/`: Modular UI components for different tabs.

## Built With

- **Vanilla JavaScript** (ES6+)
- **ElectronJS**
- **SQLite** (Native & WASM)
- **Bootstrap 5**
- **Google Gemini API**

## Credits

A full list of libraries and versions can be found in the **Credits** tab within the application.
