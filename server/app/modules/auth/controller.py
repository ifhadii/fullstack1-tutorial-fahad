from flask import Blueprint, jsonify, request
from core.validation import validate_request
from app.middleware.authentication import auth_required
from core.logger import get_module_logger
from .service import AuthService
from .validation.login import login_schema
from .validation.register import register_schema

# Create a blueprint for auth routes
auth_bp = Blueprint('auth', __name__)

# Initialize logger and service
logger = get_module_logger('auth')
auth_service = AuthService()


@auth_bp.route('/login', methods=[ 'POST'])
@validate_request(login_schema)
def login(validated_data):
    """Login endpoint"""
    try:
        username = validated_data.get('username')
        password = validated_data.get('password')
        
        logger.info(f"Login attempt for user: {username}")
        
        response = auth_service.login(username, password)
        
        logger.info(f"Login successful for user: {username}")
        
        return jsonify({
            'user': response.get('user'),
            'access_token': response.get('access_token'),
            'refresh_token': response.get('refresh_token'),
            'status': 'success'
        }), 200
        
    except ValueError as e:
        logger.warning(f"Login failed: {str(e)}")
        return jsonify({
            'message': str(e),
            'status': 'error'
        }), 401
    except Exception as e:
        logger.error(f"Login error: {str(e)}", exc_info=True)
        return jsonify({
            'message': 'An error occurred during login',
            'status': 'error'
        }), 500


@auth_bp.route('/register', methods=['POST'])
@validate_request(register_schema)
def register(validated_data):
    """Register endpoint"""
    try:
        username = validated_data.get('username')
        email = validated_data.get('email')
        password = validated_data.get('password')
        
        logger.info(f"Registration attempt for user: {username}")
        
        response = auth_service.register(username, email, password)
        
        logger.info(f"Registration successful for user: {username}")
        
        return jsonify({
            'user': response.get('user'),
            'access_token': response.get('access_token'),
            'refresh_token': response.get('refresh_token'),
            'status': 'success'
        }), 201
        
    except ValueError as e:
        logger.warning(f"Registration failed: {str(e)}")
        return jsonify({
            'message': str(e),
            'status': 'error'
        }), 400
    except Exception as e:
        logger.error(f"Registration error: {str(e)}", exc_info=True)
        return jsonify({
            'message': 'An error occurred during registration',
            'status': 'error'
        }), 500


@auth_bp.route('/me', methods=['GET'])
@auth_required
def get_current_user(current_user_id):
    """Get current authenticated user"""
    try:
        logger.info(f"Getting user info for user ID: {current_user_id}")
        
        user = auth_service.get_user_by_id(current_user_id)
        
        if not user:
            logger.warning(f"User not found: {current_user_id}")
            return jsonify({
                'message': 'User not found',
                'status': 'error'
            }), 404
        
        return jsonify({
            'user': user.to_dict(),
            'status': 'success'
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting user info: {str(e)}", exc_info=True)
        return jsonify({
            'message': 'An error occurred',
            'status': 'error'
        }), 500
