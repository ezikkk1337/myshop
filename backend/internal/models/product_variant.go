package models

import (
	"time"

	"gorm.io/gorm"
)

type ProductVariant struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	ProductID uint           `gorm:"not null;index" json:"product_id"`
	Color     string         `gorm:"size:50;not null" json:"color"`
	Size      string         `gorm:"size:20;not null" json:"size"`
	Stock     int            `gorm:"default:0" json:"stock"`
	SKU       *string        `gorm:"size:100;unique" json:"sku,omitempty"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`

	Product Product `gorm:"foreignKey:ProductID" json:"product"`
}
