package router

import (
	"myshop/backend/internal/handlers"
	"myshop/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(
	router *gin.Engine,
	productHandler *handlers.ProductHandler,
	variantHandler *handlers.ProductVariantHandler,
	authHandler *handlers.AuthHandler,
) {
	api := router.Group("/api/v1")
	{
		auth := api.Group("/auth")
		{
			auth.POST("/register", authHandler.Register)
			auth.POST("/login", authHandler.Login)

			auth.GET("/me", middleware.AuthMiddleware(), authHandler.GetMe)
		}

		products := api.Group("/products")
		{
			products.GET("", productHandler.GetAllProducts)
			products.GET("/search", productHandler.SearchProducts)
			products.GET("/:id", productHandler.GetProduct)
			products.GET("/:id/variants", variantHandler.GetVariantsByProduct)

			protected := products.Group("")
			protected.Use(middleware.AuthMiddleware())
			{
				protected.POST("", productHandler.CreateProduct)
				protected.PUT("/:id", productHandler.UpdateProduct)
				protected.DELETE("/:id", productHandler.DeleteProduct)
				protected.POST("/:id/variants", variantHandler.CreateVariant)
			}
		}

		variants := api.Group("/variants")
		variants.Use(middleware.AuthMiddleware())
		{
			variants.PUT("/:id", variantHandler.UpdateVariant)
			variants.DELETE("/:id", variantHandler.DeleteVariant)
		}
	}
}
