import os

class JWTConfig:
    def __init__(self):
        self.jwt_secret_key = os.getenv("JWT_SECRET_KEY", "secret-key")
        self.jwt_access_token_expires = int(os.getenv("JWT_ACCESS_TOKEN_EXPIRES", "24")) if os.getenv("JWT_ACCESS_TOKEN_EXPIRES") else False
        self.jwt_refresh_token_expires = int(os.getenv("JWT_REFRESH_TOKEN_EXPIRES", "30")) if os.getenv("JWT_REFRESH_TOKEN_EXPIRES") else False
