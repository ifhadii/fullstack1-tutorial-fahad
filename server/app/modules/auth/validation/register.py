register_schema = {
    'username': {'required': True, 'type': str, 'min_length': 3, 'max_length': 50},
    'email': {'required': True, 'type': str, 'email': True},
    'password': {'required': True, 'type': str, 'min_length': 6}
}