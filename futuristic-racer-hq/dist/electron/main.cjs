const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    icon: path.join(__dirname, '../../build/icon.png'),
    webPreferences: { contextIsolation: true }
  })
  const startUrl = process.env.VITE_DEV_SERVER_URL || `file://${path.join(__dirname, '../../dist/index.html')}`
  win.loadURL(startUrl)
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })
})
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
