from django.contrib import admin
from .models import Product, ProductImage


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'category',
        'price',
        'offer_price',
        'stock',
        'is_active'
    )

    list_filter = ('category', 'is_active', 'featured')

    search_fields = ('name', 'description')

    prepopulated_fields = {'slug': ('name',)}

    inlines = [ProductImageInline]