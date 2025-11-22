from dotenv import load_dotenv
from core.server import Server

load_dotenv()

# Initialize server (all logic handled in Server class)
server = Server(__name__)

# Expose Flask app for gunicorn
app = server.app


if __name__ == '__main__':
    server.run()
