from app.db.scripts import Scripts


class print_hello(Scripts):
    def run(self, *args, **kwargs):
        """Run the script"""
        print("Hello, World!")
        if args:
            print(f"Positional arguments: {args}")
        if kwargs:
            print(f"Keyword arguments: {kwargs}")
