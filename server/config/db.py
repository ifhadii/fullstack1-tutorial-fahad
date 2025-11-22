import os

class DBConfig:
    def __init__(self):
        self.db_name = os.getenv("DB_NAME")
        self.db_username = os.getenv("DB_USERNAME")
        self.db_password = os.getenv("DB_PASSWORD")
        self.db_port = os.getenv("DB_PORT", "3306")
        self.db_host = os.getenv("DB_HOST", "localhost")

    def get_database_url(self):
        return f"mysql+pymysql://{self.db_username}:{self.db_password}@{self.db_host}:{self.db_port}/{self.db_name}"