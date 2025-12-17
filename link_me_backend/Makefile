.PHONY: help build run dev clean test migrate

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

