import os
from datetime import timedelta
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from core.db import DatabaseService
from core.routes import RouteService
from config.server import ServerConfig
from config.jwt import JWTConfig
from app.modules.routes import routes
from core.logger import get_module_logger

logger = get_module_logger('server')


class Server:
    """Core server class that manages Flask app, database, and routes"""
    
    def __init__(self, name):
        self.server_config = ServerConfig()
        self.app = Flask(name)
        self.db_service = DatabaseService()
        self.route_service = RouteService(self.app)
        self._db_initialized = False
        
        # Configure CORS
        self._configure_cors()
        
        # Configure JWT
        self._configure_jwt()
        
        # Initialize routes automatically
        self._initialize_routes()
        
        # Try to initialize database (optional - server can run without it)
        self._initialize_database()
    
    def _configure_cors(self):
        """Configure CORS to allow requests from frontend"""
        # Allow requests from common frontend development ports
        # You can customize this based on your frontend URL
        CORS(
            self.app,
            origins=[
                "http://localhost:5173",  # Vite default port
                "http://localhost:3000",  # React default port
                "http://localhost:5174",  # Alternative Vite port
                "http://127.0.0.1:5173",
                "http://127.0.0.1:3000",
            ],
            methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
            allow_headers=["Content-Type", "Authorization"],
            supports_credentials=True,
        )
        logger.info("CORS configured successfully")
    
    def _configure_jwt(self):
        """Configure JWT settings with Bearer token authentication"""
        jwt_config = JWTConfig()
        self.app.config['JWT_SECRET_KEY'] = jwt_config.jwt_secret_key
        
        # Configure token location - Bearer token in Authorization header
        self.app.config['JWT_TOKEN_LOCATION'] = ['headers']
        self.app.config['JWT_HEADER_NAME'] = 'Authorization'
        self.app.config['JWT_HEADER_TYPE'] = 'Bearer'
        
        if jwt_config.jwt_access_token_expires:
            self.app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=jwt_config.jwt_access_token_expires)
        else:
            self.app.config['JWT_ACCESS_TOKEN_EXPIRES'] = False
        if jwt_config.jwt_refresh_token_expires:
            self.app.config['JWT_REFRESH_TOKEN_EXPIRES'] = timedelta(days=jwt_config.jwt_refresh_token_expires)
        else:
            self.app.config['JWT_REFRESH_TOKEN_EXPIRES'] = False
        
        jwt = JWTManager(self.app)
        
        @jwt.expired_token_loader
        def expired_token_callback(jwt_header, jwt_payload):
            return jsonify({'message': 'Token has expired', 'status': 'error'}), 401
        
        @jwt.invalid_token_loader
        def invalid_token_callback(error):
            logger.warning(f"Invalid token error: {str(error)}")
            return jsonify({
                'message': f'Invalid Bearer token: {str(error)}',
                'status': 'error'
            }), 401
        
        @jwt.unauthorized_loader
        def missing_token_callback(error):
            return jsonify({
                'message': 'Authorization header missing or invalid. Use: Authorization: Bearer <token>',
                'status': 'error'
            }), 401
    
    def _initialize_routes(self):
        """Initialize and register all routes"""
        self.register_routes(routes)
        if len(self.route_service.get_registered_routes()) <= 0:
            raise RuntimeError("Routes not registered. Call register_routes() first.")
    
    def _initialize_database(self):
        """Try to initialize database connection (fails gracefully if DB unavailable)"""
        try:
            self.init_database()
            # Create tables if they don't exist
            self._create_tables()
            # Set the global database service to use the same instance
            from core.db import set_global_db_service
            set_global_db_service(self.db_service)
            logger.info("Database initialized successfully")
        except Exception as e:
            # Database initialization failed - server can still run
            # Routes that need database will handle it gracefully
            logger.warning(f"Database initialization failed: {e}")
            logger.warning("Server will start without database connection. Some features may not work.")
    
    
    def _create_tables(self):
        """Create database tables if they don't exist"""
        try:
            # Import all models to ensure they're registered with Base
            import app.db.models  # noqa: F401  # Ensure all models registered
            
            self.db_service.create_tables()
            logger.info("Database tables initialized")
        except Exception as e:
            logger.warning(f"Failed to create database tables: {e}")
            logger.warning("You may need to run migrations or create tables manually")
    
    def init_database(self):
        """Initialize database connection"""
        if not self._db_initialized:
            self.db_service.init_db()
            self._db_initialized = True
            return self.db_service
        return self.db_service
    
    def register_routes(self, route_configs):
        """
        Register routes using RouteConfig objects
        
        Args:
            route_configs: List of RouteConfig objects with blueprint and prefix
        """
        self.route_service.register_routes(route_configs)
    
    def get_db_session(self):
        """Get a database session"""
        if not self._db_initialized:
            raise RuntimeError("Database not initialized. Call init_database() first.")
        return self.db_service.get_session()
    
    def run(self):
        """Run the Flask server"""
        self.app.run(debug=True, host=self.server_config.host, port=self.server_config.port)
