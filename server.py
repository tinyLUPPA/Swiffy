#!/usr/bin/env python3
"""
Lightweight Static HTTP Server for Swiffy (Web SWF Player)
Configures proper MIME types for WebAssembly (.wasm) and Flash (.swf)
and automatically launches the default web browser.
"""

import http.server
import socketserver
import webbrowser
import os
import sys

# Ensure UTF-8 output on Windows consoles
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
import threading
import time

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class SWFHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable CORS and disable aggressive caching for local dev
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

    def guess_type(self, path):
        # Ensure correct MIME types for WebAssembly and Flash
        if path.endswith('.wasm'):
            return 'application/wasm'
        if path.endswith('.swf'):
            return 'application/x-shockwave-flash'
        if path.endswith('.js'):
            return 'application/javascript'
        if path.endswith('.css'):
            return 'text/css'
        return super().guess_type(path)

    def log_message(self, format, *args):
        # Suppress noisy 200 logs, only show errors or key requests
        if args and str(args[1]) in ['404', '500']:
            sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")

def find_available_port(start_port=8080, max_attempts=20):
    import socket
    for port in range(start_port, start_port + max_attempts):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('127.0.0.1', port))
                return port
            except OSError:
                continue
    return start_port

def open_browser(url):
    time.sleep(0.6)
    try:
        webbrowser.open(url)
    except Exception as e:
        print(f"Note: Could not automatically open browser ({e}). Please visit {url} directly.")

def run():
    port = find_available_port(PORT)
    url = f"http://localhost:{port}"

    server_address = ('127.0.0.1', port)
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(server_address, SWFHandler) as httpd:
        print("\n" + "=" * 60)
        print("  SWIFFY - WEB SWF PLAYER RUNNING")
        print("=" * 60)
        print(f"  URL:      {url}")
        print(f"  Folder:   {DIRECTORY}")
        print("  Status:   Ready! Press Ctrl+C in this terminal to stop.")
        print("=" * 60 + "\n")

        # Launch browser in a separate background thread
        threading.Thread(target=open_browser, args=(url,), daemon=True).start()

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server. Goodbye!")
            httpd.shutdown()

if __name__ == '__main__':
    run()
