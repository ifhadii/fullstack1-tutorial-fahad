import os
class ServerConfig:
    def __init__(self):
        self.port = os.getenv("PORT")
        self.host = os.getenv("HOST")