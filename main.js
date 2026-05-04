const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { fork } = require('child_process');

let elMainWindow;
let objBackendProcess;

/**
 * Start the Express Backend Server
 */
function fnStartBackend() {
    objBackendProcess = fork(path.join(__dirname, 'server.js'));
    
    objBackendProcess.on('message', (msg) => {
        console.log('Backend message:', msg);
    });

    objBackendProcess.on('error', (err) => {
        console.error('Backend failed to start:', err);
    });
}

/**
 * Create the main application window
 */
function fnCreateWindow() {
    elMainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        },
        icon: path.join(__dirname, 'public/icons/magic.png')
    });

    // Give the backend a second to start
    setTimeout(() => {
        elMainWindow.loadFile('public/index.html');
    }, 1000);
}

app.whenReady().then(() => {
    fnStartBackend();
    fnCreateWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) fnCreateWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        if (objBackendProcess) objBackendProcess.kill();
        app.quit();
    }
});

