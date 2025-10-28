import electron from 'electron';
import url from 'url'
import path from 'path'
let app= electron.app;
let browserwindows= electron.BrowserWindow;
console.log("hola desde electron")
 let win;

 function crearventana(){
    win= new browserwindows({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true, 
      sandbox: true,           
    }
  });
    win.loadURL("https://netaru3.github.io/calculadora-sencilla/")
 }

 app.whenReady().then(function(){crearventana()}) 