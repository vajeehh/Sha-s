from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0

    readonly_fields = (
        "product_name",
        "quantity",
        "unit_price",
        "subtotal",
    )


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = (
        "order_number",
        "full_name",
        "phone",
        "payment_method",
        "payment_status",
        "order_status",
        "total_amount",
        "created_at",
    )

    list_filter = (
        "payment_method",
        "payment_status",
        "order_status",
        "created_at",
    )

    search_fields = (
        "order_number",
        "full_name",
        "phone",
        "email",
    )

    readonly_fields = (
        "order_number",
        "created_at",
        "updated_at",
        "total_amount",
    )

    inlines = [OrderItemInline]

    ordering = ("-created_at",)

    list_per_page = 20

    fieldsets = (
        ("Order Information", {
            "fields": (
                "order_number",
                "created_at",
                "updated_at",
                "total_amount",
            )
        }),
        ("Customer Information", {
            "fields": (
                "full_name",
                "phone",
                "email",
            )
        }),
        ("Payment Information", {
            "fields": (
                "payment_method",
                "payment_status",
            )
        }),
        ("Order Management", {
            "fields": (
                "order_status",
            )
        }),
    )