from app.db.scripts import Scripts
from app.db.models.user import User
from sqlalchemy.exc import IntegrityError


class create_admin(Scripts):
    """Script to create an admin user"""
    
    needs_db = True
    
    def run(self, *args, **kwargs):
        """Create admin user"""
        db_service = kwargs.get('db_service')
        
        if db_service is None:
            print("Error: Database service not available")
            print("Make sure the database is running and accessible")
            return
        
        # Ensure database is initialized
        try:
            if db_service.engine is None:
                print("Initializing database connection...")
                db_service.init_db()
        except Exception as e:
            print(f"Error: Cannot connect to database: {e}")
            print("Make sure the database server is running")
            return
        
        print("Creating admin user...")
        
        session = None
        try:
            session = db_service.get_session()
            
            # Check if admin user already exists
            admin_user = session.query(User).filter(
                (User.username == 'admin') | (User.email == 'admin@admin.com')
            ).first()
            
            if admin_user:
                print(f"Admin user already exists with ID: {admin_user.id}")
                print(f"Username: {admin_user.username}")
                print(f"Email: {admin_user.email}")
                return
            
            # Create admin user
            admin = User(
                username='admin',
                email='admin@admin.com'
            )
            admin.set_password('123')
            
            session.add(admin)
            session.commit()
            session.refresh(admin)
            
            print("Admin user created successfully!")
            print(f"ID: {admin.id}")
            print(f"Username: {admin.username}")
            print(f"Email: {admin.email}")
            print("Password: 123")
            
        except IntegrityError as e:
            if session:
                session.rollback()
            print(f"Error: Admin user might already exist - {e}")
        except Exception as e:
            if session:
                session.rollback()
            print(f"Error creating admin user: {e}")
            import traceback
            traceback.print_exc()
        finally:
            if session:
                session.close()

