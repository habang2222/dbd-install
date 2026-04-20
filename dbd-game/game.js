const statusBox = document.getElementById('status');
const statusText = document.getElementById('statusText');
const logEl = document.getElementById('log');
const serverUrl = window.DBD_SERVER_URL || 'ws://localhost:3000';
let socket;

function log(message) {
  logEl.textContent = `[${new Date().toLocaleTimeString()}] ${message}\n` + logEl.textContent;
}

function setStatus(state, text) {
  statusBox.className = `status ${state}`;
  statusText.textContent = text;
}

function connect() {
  setStatus('', 'connecting...');
  log(`Connecting to ${serverUrl}`);
  socket = new WebSocket(serverUrl);

  socket.addEventListener('open', () => {
    setStatus('connected', 'connected');
    log('Connected to DBD server');
  });

  socket.addEventListener('message', (event) => {
    log(event.data);
  });

  socket.addEventListener('close', () => {
    setStatus('closed', 'disconnected');
    log('Disconnected from server');
  });

  socket.addEventListener('error', () => {
    setStatus('closed', 'connection error');
    log('Could not connect. Check whether the server is running and the server URL is correct.');
  });
}

document.getElementById('play').addEventListener('click', () => {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    log('Server is not connected yet.');
    return;
  }

  socket.send(JSON.stringify({ type: 'join_lobby', name: 'player' }));
  log('Requested lobby join');
});

document.getElementById('ping').addEventListener('click', () => {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    log('Cannot ping because server is not connected.');
    return;
  }

  socket.send(JSON.stringify({ type: 'ping', time: Date.now() }));
  log('Ping sent');
});

connect();
