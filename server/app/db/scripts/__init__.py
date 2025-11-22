class Scripts:
    """Base class for all database scripts"""
    
    # Set to True if the script needs database access
    needs_db = True
    
    def run(self, *args, **kwargs):
        """
        Run the script
        
        Args:
            *args: Positional arguments passed to the script
            **kwargs: Keyword arguments passed to the script
                - db_service: DatabaseService instance (if needs_db=True)
        """
        pass