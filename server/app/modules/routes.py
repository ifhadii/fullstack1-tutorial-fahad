from config.route import RouteConfig
from app.modules.auth.controller import auth_bp

routes = [
    RouteConfig(blueprint=auth_bp, prefix='/api/auth'),
]