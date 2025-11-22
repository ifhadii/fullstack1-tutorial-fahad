from functools import wraps
from flask import request, jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity, jwt_required
from core.logger import get_module_logger

logger = get_module_logger('auth/middleware')


def get_bearer_token():
    """
    Extract Bearer token from Authorization header
    
    Returns:
        str: The token if found, None otherwise
    """

    auth_header = request.headers.get('Authorization', '')
    if auth_header.startswith('Bearer '):
        return auth_header[7:]  # Remove 'Bearer ' prefix
    return None


def auth_required(f):
    """
    Decorator to require Bearer token authentication for a route
    
    Usage:
        @auth_bp.route('/protected')
        @auth_required
        def protected_route(current_user_id):
            return jsonify({'message': 'Protected route'})
    
    The route expects: Authorization: Bearer <token>
    """
    @wraps(f)
    @jwt_required()
    def decorated_function(*args, **kwargs):
        current_user_id = get_jwt_identity()
        
        # Log the authenticated request
        logger.info(f"Authenticated request from user {current_user_id} to {request.path}")
        
        # Add current_user_id to kwargs
        kwargs['current_user_id'] = current_user_id
        return f(*args, **kwargs)
    
    return decorated_function


def optional_auth(f):
    """
    Decorator for routes that work with or without Bearer token authentication
    
    Usage:
        @auth_bp.route('/optional')
        @optional_auth
        def optional_route(current_user_id=None):
            if current_user_id:
                return jsonify({'message': 'Authenticated user'})
            return jsonify({'message': 'Anonymous user'})
    
    If Bearer token is provided: Authorization: Bearer <token>
    """
    @wraps(f)
    def decorated_function(*args, **kwargs):
        try:
            verify_jwt_in_request(optional=True)
            current_user_id = get_jwt_identity()
            kwargs['current_user_id'] = current_user_id
        except Exception:
            kwargs['current_user_id'] = None
        
        return f(*args, **kwargs)
    
    return decorated_function

