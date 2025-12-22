.PHONY: help build run dev clean test migrate db

help: ## Show this help
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

build: ## Build the application
	@echo "🔨 Building application..."
	@go build -o build/link-me-backend cmd/main.go
	@echo "✅ Build complete"

run: build ## Build and run the application
	@echo "🚀 Starting server..."
	@./build/link-me-backend

dev: ## Run in development mode with hot reload (requires air)
	@echo "🔥 Starting development server..."
	@air

clean: ## Clean build artifacts
	@echo "🧹 Cleaning..."
	@rm -rf build/
	@echo "✅ Clean complete"

test: ## Run tests
	@echo "🧪 Running tests..."
	@go test -v ./...

deps: ## Download dependencies
	@echo "📦 Downloading dependencies..."
	@go mod download
	@go mod tidy
	@echo "✅ Dependencies installed"

migrate: ## Run database migrations
	@echo "🗄️  Running migrations..."
	@bash scripts/migrate.sh
	@echo "✅ Migrations complete"

lint: ## Run linter
	@echo "🔍 Running linter..."
	@golangci-lint run
	@echo "✅ Linting complete"

db: ## Create database and run init script
	@echo "🗄️  Creating database..."
	@DB_NAME=$${DB_NAME:-link_me}; \
	DB_USER=$${DB_USER:-$$(whoami)}; \
	DB_HOST=$${DB_HOST:-localhost}; \
	DB_PORT=$${DB_PORT:-5432}; \
	PSQL=$$(which psql 2>/dev/null || echo "/opt/homebrew/opt/postgresql@15/bin/psql" || echo "psql"); \
	echo "Creating database $$DB_NAME if not exists..."; \
	$$PSQL -h $$DB_HOST -p $$DB_PORT -U $$DB_USER -d postgres -c "CREATE DATABASE $$DB_NAME;" 2>/dev/null || echo "Database $$DB_NAME already exists or error occurred"; \
	echo "Running init script..."; \
	$$PSQL -h $$DB_HOST -p $$DB_PORT -U $$DB_USER -d $$DB_NAME -f migrations/init_db.sql; \
	echo "✅ Database initialized"

