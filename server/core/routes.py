from flask import Blueprint
from typing import List, Dict, Any
from config.route import RouteConfig


class RouteService:
    """Core service for managing route registration"""
    
    def __init__(self, app):
        self.app = app
        self.registered_routes = []
    
    def register_routes(self, route_configs: List[RouteConfig]):
        """
        Register multiple routes with their prefixes and blueprints
        
        Args:
            route_configs: List of RouteConfig objects containing blueprint and prefix
        """
        for config in route_configs:
            if not isinstance(config, RouteConfig):
                raise TypeError("All items in route_configs must be RouteConfig instances")
            
            blueprint = config.blueprint
            prefix = config.prefix or ""
            
            # Register blueprint with prefix
            self.app.register_blueprint(blueprint, url_prefix=prefix)
            self.registered_routes.append({
                'name': blueprint.name,
                'prefix': prefix,
                'url_prefix': prefix
            })
    
    def get_registered_routes(self):
        """Get list of all registered routes"""
        return self.registered_routes