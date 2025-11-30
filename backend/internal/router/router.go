package router

import (
	"myshop/backend/internal/handlers"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine, productHandler *handlers.ProductHandler, variantHandler *handlers.ProductVariantHandler) {
	api := router.Group("/api/v1")
	{
		products := api.Group("/products")
		{
			products.POST("", productHandler.CreateProduct)
			products.GET("", productHandler.GetAllProducts)

			products.POST("/:id/variants", variantHandler.CreateVariant)
			products.GET("/:id/variants", variantHandler.GetVariantsByProduct)

			products.GET("/:id", productHandler.GetProduct)
			products.PUT("/:id", productHandler.UpdateProduct)
			products.DELETE("/:id", productHandler.DeleteProduct)
		}

		variants := api.Group("/variants")
		{
			variants.PUT("/:id", variantHandler.UpdateVariant)
			variants.DELETE("/:id", variantHandler.DeleteVariant)
		}
	}
}
