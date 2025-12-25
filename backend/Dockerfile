FROM python:3.10-slim

WORKDIR /app

# Install system dependencies for psycopg2 and others if needed
RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install -r requirements.txt

# Copy the backend code into /app/backend to preserve package structure
COPY . /app/backend

# Set PYTHONPATH so python can find the 'backend' package
ENV PYTHONPATH=/app

# Expose the port
EXPOSE 8000

# Command to run the application
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
