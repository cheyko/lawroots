# Use slim Python 3.11 image
FROM python:3.11-slim

# Set working directory to parent of api/
WORKDIR /lawroots

# Install system dependencies for psycopg2 and build tools
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY api/requirements.txt api/requirements.txt

# Upgrade pip and install dependencies
RUN pip install --upgrade pip \
    && pip install --no-cache-dir -r api/requirements.txt

# Copy app source code
COPY api/ api/

# Expose port
EXPOSE 8080

# Run Gunicorn (note the package path)
CMD ["gunicorn", "api.wsgi:app", "-w", "2", "-b", "0.0.0.0:8080", "-t", "30"]
