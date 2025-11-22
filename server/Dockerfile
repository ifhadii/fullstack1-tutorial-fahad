# Use Python 3.12 slim image
FROM python:3.12-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1


# Set work directory
WORKDIR /app

# Install uv using pip
RUN pip install --upgrade pip
RUN pip install uv

# Copy pyproject.toml and requirements (optional)
COPY pyproject.toml poetry.lock* ./


# Copy the rest of the app
COPY . .

# Expose port from .env
EXPOSE 8050

# Run uv with hot reload
CMD ["uv", "run","gunicorn", "--bind", "127.0.0.1:8050", "--reload", "server:app"]

