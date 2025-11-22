from flask import Blueprint


class RouteConfig:
    """Configuration object for route registration"""
    def __init__(self, blueprint: Blueprint, prefix: str = None):
        self.blueprint = blueprint
        self.prefix = prefix