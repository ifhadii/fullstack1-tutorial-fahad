import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session
from sqlalchemy.ext.declarative import declarative_base
from config.db import DBConfig

Base = declarative_base()

# Global database service instance
_db_service = None


def get_db_service() -> 'DatabaseService':
    """Get the global database service instance"""
    global _db_service
    if _db_service is None:
        _db_service = DatabaseService()
    return _db_service


def init_global_db():
    """Initialize the global database service"""
    global _db_service
    if _db_service is None:
        _db_service = DatabaseService()
    if _db_service.engine is None:
        try:
            _db_service.init_db()
            # Create tables if they don't exist
            _db_service.create_tables()
        except Exception as e:
            # If initialization fails, return None or raise
            raise
    return _db_service

def set_global_db_service(db_service):
    """Set the global database service instance"""
    global _db_service
    _db_service = db_service


class DatabaseService:
    
    def __init__(self):
        self.db_config = DBConfig()
        self.engine = None
        self.session_factory = None
        self.Session = None
        
    def init_db(self):
        """Initialize database connection and test it"""
        print("Initializing database")
        
        # Check for None values (empty strings are valid for passwords)
        if (self.db_config.db_username is None or 
            self.db_config.db_password is None or 
            self.db_config.db_name is None):
            raise ValueError("Missing required database environment variables")
        
        database_url = self.db_config.get_database_url()
        self.engine = create_engine(
            database_url,
            pool_pre_ping=True,
            pool_recycle=3600,
            echo=False,
            connect_args={"connect_timeout": 5}
        )
        
        # Test the connection
        try:
            from sqlalchemy import text
            with self.engine.connect() as conn:
                conn.execute(text("SELECT 1"))
        except Exception as e:
            error_msg = str(e)[:200] if len(str(e)) > 200 else str(e)
            raise ConnectionError(
                f"Failed to connect to database at {self.db_config.db_host}:{self.db_config.db_port}. "
                f"Error: {error_msg}. "
                f"Make sure the database server is running (check with: docker ps | grep mariadb)"
            ) from e
        
        self.session_factory = sessionmaker(bind=self.engine)
        self.Session = scoped_session(self.session_factory)
        
        return self.engine
    
    def get_session(self):
        """Get a database session"""
        if self.Session is None:
            raise RuntimeError("Database not initialized. Call init_db() first.")
        return self.Session()
    
    def close_session(self):
        """Close the current session"""
        if self.Session:
            self.Session.remove()
    
    def create_tables(self):
        """Create all tables defined in models"""
        if self.engine is None:
            raise RuntimeError("Database not initialized. Call init_db() first.")
        
        # Import all models to ensure they're registered with Base
        import app.db.models  # noqa: F401  # Ensure all models are registered
        
        Base.metadata.create_all(self.engine)

