package main

import (
	"context"
	"database/sql"
	"flag"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"link-me-backend/config"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/routes"

	"github.com/gorilla/mux"
	_ "github.com/lib/pq"
)

func main() {
	// 🏁 CLI flags
	port := flag.String("port", "8080", "Server port")
	help := flag.Bool("h", false, "Show help")
	flag.Parse()

	if *help {
		fmt.Println("Usage:")
		flag.PrintDefaults()
		os.Exit(0)
	}

	// 🧠 Load configuration
	log.Println("Loading config...")
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatal("Failed to load config:", err)
	}

	// 🗄️ Connect to database
	log.Println("Connecting to database...")
	dsn := cfg.Database.ConnectionString()

	db, err := sql.Open("postgres", dsn)
	if err != nil {
		log.Fatal("Failed to connect to the database:", err)
	}
	defer db.Close()

	// Test database connection
	if err := db.Ping(); err != nil {
		log.Fatal("Failed to ping database:", err)
	}
	log.Println("✅ Database connected.")

	// 🛣️ Setup router
	router := mux.NewRouter()

	// Apply global middleware
	router.Use(middleware.Logging)
	router.Use(middleware.CORS)

	// API v1 prefix
	api := router.PathPrefix("/api/v1").Subrouter()

	// Initialize routes
	routes.InitHealthRoutes(api)
	routes.InitAuthRoutes(api, db)
	routes.InitPublicProfileRoutes(api, db) // Public routes BEFORE protected routes
	routes.InitUserRoutes(api, db)
	routes.InitLinkRoutes(api, db)
	routes.InitProfileRoutes(api, db)
	routes.InitProjectRoutes(api, db)
	routes.InitPlanRoutes(api, db)
	routes.InitMeRoutes(api, db)
	routes.InitTechStackRoutes(api, db)

	// 🚀 Start server
	addr := fmt.Sprintf(":%s", *port)
	log.Printf("🚀 Server starting on %s", addr)

	// Graceful shutdown setup
	srv := &http.Server{
		Addr:         addr,
		Handler:      router,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	// Start server in goroutine
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server error: %v", err)
		}
	}()

	// Wait for interrupt signal to gracefully shutdown the server
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, os.Interrupt, syscall.SIGTERM)
	<-quit

	log.Println("Shutting down server...")

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		log.Fatal("Server forced to shutdown:", err)
	}

	log.Println("Server exited")
}

