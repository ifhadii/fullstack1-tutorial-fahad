#!/usr/bin/env python3
"""
Script runner for database scripts.

Usage:
    # Recommended: Use the run-script wrapper (easiest)
    ./run-script <script_name> [extra_args...]
    
    # Or use uv directly with workaround for venv permission issues
    UV_PROJECT_ENVIRONMENT=.venv-new uv run script.py <script_name> [extra_args...]
    
    # Or use python directly
    python script.py <script_name> [extra_args...]
    
Example:
    ./run-script 1_print_hello
    ./run-script 1_print_hello arg1 arg2
    ./run-script 1_print_hello --key=value
    ./run-script 2_example_db arg1 --key=value
    
Database Access:
    If a script class has `needs_db = True`, the database will be automatically
    initialized and passed to the script's run() method as `db_service` in kwargs.
    
    Example script with database:
        class my_script(Scripts):
            needs_db = True
            
            def run(self, *args, **kwargs):
                db_service = kwargs.get('db_service')
                session = db_service.get_session()
                # Use session here
                session.close()
"""

import sys
import importlib
import os
from pathlib import Path

# Load environment variables if dotenv is available
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass  # dotenv is optional

# Add the project root to Python path
project_root = Path(__file__).parent
sys.path.insert(0, str(project_root))


def load_script(script_name: str):
    """
    Dynamically load a script module from app/db/scripts/
    
    Args:
        script_name: Name of the script file (without .py extension)
        
    Returns:
        Script class instance
    """
    scripts_dir = project_root / "app" / "db" / "scripts"
    script_path = scripts_dir / f"{script_name}.py"
    
    if not script_path.exists():
        raise FileNotFoundError(
            f"Script '{script_name}' not found in {scripts_dir}. "
            f"Available scripts: {[f.stem for f in scripts_dir.glob('*.py') if f.stem != '__init__']}"
        )
    
    # Import the script module
    module_name = f"app.db.scripts.{script_name}"
    try:
        module = importlib.import_module(module_name)
    except ImportError as e:
        raise ImportError(f"Failed to import script '{script_name}': {e}")
    
    # Find the script class (first class that inherits from Scripts)
    from app.db.scripts import Scripts
    
    script_class = None
    for attr_name in dir(module):
        attr = getattr(module, attr_name)
        if (isinstance(attr, type) and 
            issubclass(attr, Scripts) and 
            attr is not Scripts):
            script_class = attr
            break
    
    if script_class is None:
        raise ValueError(
            f"No script class found in '{script_name}'. "
            f"Script must contain a class that inherits from Scripts."
        )
    
    return script_class()


def parse_arguments(args):
    """
    Parse command-line arguments into script name and extra arguments
    
    Args:
        args: List of command-line arguments
        
    Returns:
        tuple: (script_name, extra_args)
    """
    if len(args) < 1:
        return None, []
    
    script_name = args[0]
    extra_args = args[1:]
    
    return script_name, extra_args


def main():
    """Main entry point for script runner"""
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    
    # Parse arguments
    script_name, extra_args = parse_arguments(sys.argv[1:])
    
    if not script_name:
        print("Error: Script name is required")
        print(__doc__)
        sys.exit(1)
    
    try:
        # Load the script
        script_instance = load_script(script_name)
        
        # Check if script needs database and initialize if needed
        db_service = None
        if getattr(script_instance, 'needs_db', False):
            print(f"Initializing database for script: {script_name}")
            try:
                from core.db import DatabaseService
                print("Initializing database")
                print(f"Database URL: {os.getenv('DB_NAME')}")
                db_service = DatabaseService()
                db_service.init_db()
                print("Database initialized successfully")
            except Exception as e:
                print(f"Warning: Failed to initialize database: {e}")
                print("Script may not work correctly without database access")
                # Continue anyway - let the script handle the missing db_service
        
        # Parse extra_args into positional and keyword arguments
        positional_args = []
        keyword_args = {}
        
        for arg in extra_args:
            if '=' in arg and arg.startswith('--'):
                # Keyword argument: --key=value
                key, value = arg[2:].split('=', 1)
                keyword_args[key] = value
            else:
                # Positional argument
                positional_args.append(arg)
        
        # Add db_service to keyword arguments if script needs it
        if db_service is not None:
            keyword_args['db_service'] = db_service
        
        # Run the script
        print(f"Running script: {script_name}")
        if positional_args or (keyword_args and 'db_service' not in keyword_args):
            # Don't print db_service in arguments as it's an object
            filtered_kwargs = {k: v for k, v in keyword_args.items() if k != 'db_service'}
            if positional_args or filtered_kwargs:
                print(f"Arguments: {positional_args}, {filtered_kwargs}")
        
        script_instance.run(*positional_args, **keyword_args)
        
        # Clean up database session if it was initialized
        if db_service is not None:
            try:
                db_service.close_session()
            except Exception:
                pass  # Ignore cleanup errors
        
        print(f"Script '{script_name}' completed successfully")
        
    except FileNotFoundError as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)
    except ImportError as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)
    except ValueError as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"Error running script '{script_name}': {e}", file=sys.stderr)
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == "__main__":
    main()
