# My Lab API

Rust backend for the efficiency toolbox.

## Local Run

```bash
cargo run
```

The API listens on `127.0.0.1:3001` by default.

```bash
curl http://127.0.0.1:3001/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "my-lab-api",
  "version": "0.1.0"
}
```

## Ubuntu Setup

```bash
sudo apt update
sudo apt install -y curl git build-essential pkg-config libssl-dev nginx
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source "$HOME/.cargo/env"
```

## Build

```bash
cd server
cargo build --release
```

The binary will be created at:

```txt
server/target/release/my-lab-api
```

## systemd Example

Create `/etc/systemd/system/my-lab-api.service`:

```ini
[Unit]
Description=My Lab API
After=network.target

[Service]
WorkingDirectory=/opt/my-lab/server
ExecStart=/opt/my-lab/server/target/release/my-lab-api
Restart=always
Environment=PORT=3001

[Install]
WantedBy=multi-user.target
```

Then run:

```bash
sudo systemctl daemon-reload
sudo systemctl enable my-lab-api
sudo systemctl start my-lab-api
sudo systemctl status my-lab-api
```

## Nginx Proxy Example

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:3001/api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```
