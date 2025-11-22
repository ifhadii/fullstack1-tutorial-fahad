from datetime import timedelta
from flask_jwt_extended import create_access_token, create_refresh_token
from sqlalchemy.exc import IntegrityError
from core.db import get_db_service
from core.logger import get_module_logger
from app.db.models.user import User

logger = get_module_logger('auth')


class AuthService:
    """Authentication service"""
    
    
    def register(self, username: str, email: str, password: str) -> dict:
        """
        Register a new user
        
        Args:
            username: User's username
            email: User's email
            password: User's password
            
        Returns:
            dict: User data and tokens
            
        Raises:
            ValueError: If registration fails
        """
        db_service = get_db_service()
        if db_service is None or db_service.engine is None:
            raise ValueError("Database service not initialized")
        
        logger.info(f"Attempting to register user: {username}")
        
        session = None
        try:
            session = db_service.get_session()
            
            # Check if user already exists
            existing_user = session.query(User).filter(
                (User.username == username) | (User.email == email)
            ).first()
            
            if existing_user:
                if existing_user.username == username:
                    logger.warning(f"Registration failed: username '{username}' already exists")
                    raise ValueError("Username already exists")
                else:
                    logger.warning(f"Registration failed: email '{email}' already exists")
                    raise ValueError("Email already exists")
            
            # Create new user
            user = User(
                username=username,
                email=email
            )
            user.set_password(password)
            
            session.add(user)
            session.commit()
            session.refresh(user)
            
            logger.info(f"User registered successfully: {username} (ID: {user.id})")
            
            # Generate tokens (identity must be a string)
            access_token = create_access_token(
                identity=str(user.id),
                expires_delta=timedelta(hours=24)
            )
            refresh_token = create_refresh_token(identity=str(user.id))
            
            return {
                'user': user.to_dict(),
                'access_token': access_token,
                'refresh_token': refresh_token
            }
            
        except IntegrityError as e:
            if session:
                session.rollback()
            logger.error(f"Database integrity error during registration: {str(e)}")
            raise ValueError("User already exists")
        except ValueError:
            raise
        except Exception as e:
            if session:
                session.rollback()
            logger.error(f"Registration error: {str(e)}")
            raise ValueError(f"Registration failed: {str(e)}")
        finally:
            if session:
                session.close()
    
    def login(self, username: str, password: str) -> dict:
        """
        Authenticate user and return tokens
        
        Args:
            username: User's username or email
            password: User's password
            
        Returns:
            dict: Dictionary containing access_token and refresh_token
            
        Raises:
            ValueError: If credentials are invalid
        """
        db_service = get_db_service()
        if db_service is None or db_service.engine is None:
            raise ValueError("Database service not initialized")
        
        logger.info(f"Login attempt for: {username}")
        
        session = None
        try:
            session = db_service.get_session()
            
            # Find user by username or email
            user = session.query(User).filter(
                (User.username == username) | (User.email == username)
            ).first()
            
            if not user:
                logger.warning(f"Login failed: user '{username}' not found")
                raise ValueError("Invalid username or password")
            
            # Check password
            if not user.check_password(password):
                logger.warning(f"Login failed: invalid password for user '{username}'")
                raise ValueError("Invalid username or password")
            
            logger.info(f"User logged in successfully: {username} (ID: {user.id})")
            
            # Generate tokens (identity must be a string)
            access_token = create_access_token(
                identity=str(user.id),
                expires_delta=timedelta(hours=24)
            )            
            return {
                'user': user.to_dict(),
                'access_token': access_token,
            }
            
        except ValueError:
            raise
        except Exception as e:
            logger.error(f"Login error: {str(e)}")
            raise ValueError(f"Login failed: {str(e)}")
        finally:
            if session:
                session.close()
    
    def get_user_by_id(self, user_id) -> User:
        """
        Get user by ID
        
        Args:
            user_id: User ID (can be string or int, as JWT returns string)
            
        Returns:
            User object or None
        """
        db_service = get_db_service()
        if db_service is None or db_service.engine is None:
            return None
        
        session = None
        try:
            # Convert to int if it's a string (JWT returns string)
            user_id_int = int(user_id) if isinstance(user_id, str) else user_id
            
            session = db_service.get_session()
            user = session.query(User).filter(User.id == user_id_int).first()
            return user
        except (ValueError, TypeError) as e:
            logger.error(f"Invalid user ID format: {user_id} - {str(e)}")
            return None
        except Exception as e:
            logger.error(f"Error getting user by ID {user_id}: {str(e)}")
            return None
        finally:
            if session:
                session.close()
