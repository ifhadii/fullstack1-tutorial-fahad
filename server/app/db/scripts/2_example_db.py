from app.db.scripts import Scripts


class example_db(Scripts):
    """Example script that uses the database"""
    
    # Set needs_db to True to enable database initialization
    needs_db = True
    
    def run(self, *args, **kwargs):
        """Run the script with database access"""
        db_service = kwargs.get('db_service')
        
        if db_service is None:
            print("Error: Database service not available")
            return
        
        print("Database connection is available!")
        
        # Example: Get a database session
        try:
            session = db_service.get_session()
            print("Successfully obtained database session")
            
            # You can use the session here to query the database
            # Example:
            # from app.db.models.user import User
            # users = session.query(User).all()
            # print(f"Found {len(users)} users")
            
            # Don't forget to close the session when done
            session.close()
            
        except Exception as e:
            print(f"Error accessing database: {e}")
        
        if args:
            print(f"Positional arguments: {args}")
        if kwargs and 'db_service' not in kwargs:
            print(f"Other keyword arguments: {kwargs}")

