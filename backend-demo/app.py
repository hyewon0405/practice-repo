import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Handler(BaseHTTPRequestHandler):

    def do_GET(self):
        if self.path == "/health":
            status = 200
            data = {
                "status": "healthy",
                "service": "oss-backend"
            }

        elif self.path == "/":
            status = 200
            data = {
                "message": "Cloud Deployment Success!",
                "version": "1.0.0",
                "platform": "Render",
                "runtime": "Docker"
            }

        else:
            status = 404
            data = {"error": "Not Found"}

        body = json.dumps(data).encode("utf-8")

        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 10000))

    print(f"Server running on port {port}", flush=True)

    server = ThreadingHTTPServer(("0.0.0.0", port), Handler)
    server.serve_forever()
