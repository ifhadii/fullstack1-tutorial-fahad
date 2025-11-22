import logging
import os
from logging.handlers import RotatingFileHandler
from pathlib import Path


def setup_logger(name, log_file=None, level=logging.INFO):
    """
    Set up a logger for a module
    
    Args:
        name: Logger name (usually __name__)
        log_file: Optional log file path. If None, logs to console only
        level: Logging level (default: INFO)
        
    Returns:
        Logger instance
    """
    logger = logging.getLogger(name)
    logger.setLevel(level)
    
    # Avoid adding handlers multiple times
    if logger.handlers:
        return logger
    
    # Create formatter
    formatter = logging.Formatter(
        '%(asctime)s - %(name)s - %(levelname)s - %(message)s',
        datefmt='%Y-%m-%d %H:%M:%S'
    )
    
    # Console handler
    console_handler = logging.StreamHandler()
    console_handler.setLevel(level)
    console_handler.setFormatter(formatter)
    logger.addHandler(console_handler)
    
    # File handler (if log_file is provided)
    if log_file:
        # Create logs directory if it doesn't exist
        log_path = Path(log_file)
        log_path.parent.mkdir(parents=True, exist_ok=True)
        
        file_handler = RotatingFileHandler(
            log_file,
            maxBytes=10 * 1024 * 1024,  # 10MB
            backupCount=5
        )
        file_handler.setLevel(level)
        file_handler.setFormatter(formatter)
        logger.addHandler(file_handler)
    
    return logger


def get_module_logger(module_name):
    """
    Get a logger for a specific module
    
    Args:
        module_name: Name of the module (e.g., 'auth', 'user')
        
    Returns:
        Logger instance configured for the module
    """
    log_dir = Path("logs")
    log_file = log_dir / f"{module_name}.log"
    
    return setup_logger(f"app.modules.{module_name}", str(log_file))

