import json
import os
import smtplib
import urllib.request
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, HTTPServer


HOST = "127.0.0.1"
PORT = 8765


def load_config():
    config = {
        "smtp_host": os.environ.get("SMTP_HOST", "smtp.gmail.com"),
        "smtp_port": int(os.environ.get("SMTP_PORT", "587")),
        "smtp_user": os.environ.get("SMTP_USER", ""),
        "smtp_password": os.environ.get("SMTP_PASSWORD", ""),
        "from_email": os.environ.get("SMTP_FROM", os.environ.get("SMTP_USER", "")),
        "google_chat_webhook": os.environ.get("GOOGLE_CHAT_WEBHOOK", ""),
    }

    if os.path.exists("email_config.json"):
        with open("email_config.json", "r", encoding="utf-8") as file:
            file_config = json.load(file)
        config.update(file_config)

    return config


class EmailHandler(BaseHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        if self.path not in ("/send-email", "/send-chat"):
            self.send_json(404, {"ok": False, "error": "Not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            if self.path == "/send-email":
                send_email(payload)
            else:
                send_google_chat(payload)
            self.send_json(200, {"ok": True})
        except Exception as error:
            self.send_json(500, {"ok": False, "error": str(error)})

    def send_json(self, status, payload):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(payload).encode("utf-8"))

    def log_message(self, format, *args):
        return


def send_email(payload):
    config = load_config()
    if not config["smtp_user"] or not config["smtp_password"]:
        raise RuntimeError("Missing SMTP credentials. Create email_config.json first.")

    message = EmailMessage()
    message["From"] = config["from_email"] or config["smtp_user"]
    message["To"] = payload["to"]
    message["Subject"] = payload["subject"]
    message.set_content(payload["body"])

    with smtplib.SMTP(config["smtp_host"], int(config["smtp_port"])) as smtp:
        smtp.starttls()
        smtp.login(config["smtp_user"], config["smtp_password"])
        smtp.send_message(message)


def send_google_chat(payload):
    config = load_config()
    webhook = config.get("google_chat_webhook", "")
    if not webhook:
        raise RuntimeError("Missing Google Chat webhook in email_config.json.")

    data = json.dumps({"text": payload["text"]}).encode("utf-8")
    request = urllib.request.Request(
        webhook,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=15) as response:
        if response.status >= 400:
            raise RuntimeError(f"Google Chat failed with status {response.status}")


if __name__ == "__main__":
    print(f"SEO task email server running at http://{HOST}:{PORT}")
    print("Keep this window open while using the dashboard.")
    HTTPServer((HOST, PORT), EmailHandler).serve_forever()
