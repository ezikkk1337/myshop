package main

import (
	"fmt"
	"log"

	"myshop/backend/config"
	"myshop/backend/internal/database"
	"myshop/backend/internal/handlers"
	"myshop/backend/internal/middleware"
	"myshop/backend/internal/models"
	"myshop/backend/internal/repository"
	"myshop/backend/internal/router"
	"myshop/backend/internal/service"

	"github.com/gin-gonic/gin"
)

func main() {
	cfg := config.Load()
	db, err := database.Connect(cfg)
	if err != nil {
		log.Fatalf("Database connection error: %v", err)
	}

	err = database.Migrations(db, &models.Product{}, &models.ProductVariant{})
	if err != nil {
		log.Fatalf("Database migration error: %v", err)
	}

	productHandler := handlers.NewProductHandler(
		service.NewProductService(
			repository.NewProductRepository(db),
		),
	)

	r := gin.Default()

	r.Use(middleware.CORSMiddleware())
	variantRepo := repository.NewProductVariantRepository(db)
	variantService := service.NewProductVariantService(variantRepo)
	variantHandler := handlers.NewProductVariantHandler(variantService)
	router.SetupRoutes(r, productHandler, variantHandler)

	fmt.Println("🚀 MyShop Backend starting...")

	if err := r.Run(":" + cfg.Server.Port); err != nil {
		log.Fatalf("Failed to run server: %v", err)
	}
}
