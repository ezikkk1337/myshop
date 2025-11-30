package service

import (
	"myshop/backend/internal/models"
	"myshop/backend/internal/repository"
)

type ProductVariantService interface {
	CreateVariant(variant *models.ProductVariant) error
	GetVariant(id uint) (*models.ProductVariant, error)
	GetVariantsByProduct(productID uint) ([]models.ProductVariant, error)
	UpdateVariant(variant *models.ProductVariant) error
	DeleteVariant(id uint) error
}

type productVariantService struct {
	repo repository.ProductVariantRepository
}

func NewProductVariantService(repo repository.ProductVariantRepository) ProductVariantService {
	return &productVariantService{repo: repo}
}

func (s *productVariantService) CreateVariant(variant *models.ProductVariant) error {
	return s.repo.Create(variant)
}

func (s *productVariantService) GetVariant(id uint) (*models.ProductVariant, error) {
	return s.repo.GetByID(id)
}

func (s *productVariantService) GetVariantsByProduct(productID uint) ([]models.ProductVariant, error) {
	return s.repo.GetByProductID(productID)
}

func (s *productVariantService) UpdateVariant(variant *models.ProductVariant) error {
	return s.repo.Update(variant)
}

func (s *productVariantService) DeleteVariant(id uint) error {
	return s.repo.Delete(id)
}
