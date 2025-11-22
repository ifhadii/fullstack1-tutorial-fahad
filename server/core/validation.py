from functools import wraps
from flask import request, jsonify
from typing import Dict, List, Optional, Any, Callable


class ValidationError(Exception):
    """Custom exception for validation errors"""
    def __init__(self, message: str, field: str = None):
        self.message = message
        self.field = field
        super().__init__(self.message)


class RequestValidator:
    """Request validation utility"""
    
    @staticmethod
    def validate_required(data: Dict, fields: List[str]) -> None:
        """
        Validate that required fields are present
        
        Args:
            data: Data dictionary to validate
            fields: List of required field names
            
        Raises:
            ValidationError: If any required field is missing
        """
        missing = [field for field in fields if field not in data or data[field] is None]
        if missing:
            raise ValidationError(
                f"Missing required fields: {', '.join(missing)}",
                field=missing[0] if len(missing) == 1 else None
            )
    
    @staticmethod
    def validate_type(data: Dict, field: str, expected_type: type) -> None:
        """
        Validate field type
        
        Args:
            data: Data dictionary
            field: Field name to validate
            expected_type: Expected type
            
        Raises:
            ValidationError: If field type doesn't match
        """
        if field in data and not isinstance(data[field], expected_type):
            raise ValidationError(
                f"Field '{field}' must be of type {expected_type.__name__}",
                field=field
            )
    
    @staticmethod
    def validate_length(data: Dict, field: str, min_length: int = None, max_length: int = None) -> None:
        """
        Validate string length
        
        Args:
            data: Data dictionary
            field: Field name to validate
            min_length: Minimum length
            max_length: Maximum length
            
        Raises:
            ValidationError: If length validation fails
        """
        if field not in data:
            return
        
        value = data[field]
        if not isinstance(value, str):
            return
        
        length = len(value)
        if min_length and length < min_length:
            raise ValidationError(
                f"Field '{field}' must be at least {min_length} characters",
                field=field
            )
        if max_length and length > max_length:
            raise ValidationError(
                f"Field '{field}' must be at most {max_length} characters",
                field=field
            )
    
    @staticmethod
    def validate_email(data: Dict, field: str = 'email') -> None:
        """
        Validate email format
        
        Args:
            data: Data dictionary
            field: Email field name
            
        Raises:
            ValidationError: If email format is invalid
        """
        import re
        if field not in data:
            return
        
        email = data[field]
        if not isinstance(email, str):
            raise ValidationError(f"Field '{field}' must be a string", field=field)
        
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        if not re.match(pattern, email):
            raise ValidationError(f"Field '{field}' must be a valid email address", field=field)


def validate_request(schema: Dict[str, Dict[str, Any]]):
    """
    Decorator to validate request data
    
    Args:
        schema: Validation schema
            Example: {
                'username': {'required': True, 'type': str, 'min_length': 3, 'max_length': 50},
                'email': {'required': True, 'type': str, 'email': True},
                'password': {'required': True, 'type': str, 'min_length': 6}
            }
    
    Returns:
        Decorator function
    """
    def decorator(f: Callable) -> Callable:
        @wraps(f)
        def wrapper(*args, **kwargs):
            try:
                # Get request data based on method
                if request.method == 'GET':
                    data = request.args.to_dict()
                else:
                    data = request.get_json() or {}
                
                validator = RequestValidator()
                
                # Validate required fields
                required_fields = [field for field, rules in schema.items() if rules.get('required', False)]
                validator.validate_required(data, required_fields)
                
                # Validate each field
                for field, rules in schema.items():
                    if field not in data:
                        continue
                    
                    # Type validation
                    if 'type' in rules:
                        validator.validate_type(data, field, rules['type'])
                    
                    # Length validation
                    if 'min_length' in rules or 'max_length' in rules:
                        validator.validate_length(
                            data, field,
                            min_length=rules.get('min_length'),
                            max_length=rules.get('max_length')
                        )
                    
                    # Email validation
                    if rules.get('email', False):
                        validator.validate_email(data, field)
                
                # Add validated data to kwargs
                kwargs['validated_data'] = data
                return f(*args, **kwargs)
                
            except ValidationError as e:
                return jsonify({
                    'message': e.message,
                    'field': e.field,
                    'status': 'error'
                }), 400
            except Exception as e:
                return jsonify({
                    'message': 'Validation error',
                    'status': 'error'
                }), 400
        
        return wrapper
    return decorator

