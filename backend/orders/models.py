
from django.db import models
from django.conf import settings
from django.utils import timezone

from products.models import Product


class Order(models.Model):

    # Payment methods
    PAYMENT_CHOICES = [
        ("gpay", "Google Pay"),
        ("cash", "Cash by Hand"),
    ]

    # Payment status
    PAYMENT_STATUS_CHOICES = [
        ("pending", "Pending"),
        ("paid", "Paid"),
    ]

    # Order status
    ORDER_STATUS_CHOICES = [
        ("new", "New"),
        ("processing", "Processing"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    # Unique order number
    order_number = models.CharField(
        max_length=20,
        unique=True,
        blank=True
    )

    # Customer account relationship
    # Nullable to preserve existing orders
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="orders",
        null=True,
        blank=True
    )

    # Customer details
    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=15)
    email = models.EmailField(blank=True, null=True)

    # Payment method
    payment_method = models.CharField(
        max_length=20,
        choices=PAYMENT_CHOICES
    )

    # Payment status
    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS_CHOICES,
        default="pending"
    )

    # Order status
    order_status = models.CharField(
        max_length=20,
        choices=ORDER_STATUS_CHOICES,
        default="new"
    )

    # Total order amount
    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    # Order timestamps
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    # Generate order number automatically
    def save(self, *args, **kwargs):

        is_new = self.pk is None

        super().save(*args, **kwargs)

        if is_new and not self.order_number:

            self.order_number = f"SHP-{self.pk:06d}"

            super().save(
                update_fields=["order_number"]
            )

    def __str__(self):
        return f"{self.order_number} - {self.full_name}"

    class Meta:
        ordering = ["-created_at"]


class OrderItem(models.Model):

    # Link to order
    order = models.ForeignKey(
        Order,
        related_name="items",
        on_delete=models.CASCADE
    )

    # Link to product
    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
        related_name="order_items"
    )

    # Product name snapshot
    product_name = models.CharField(max_length=255)

    # Quantity ordered
    quantity = models.PositiveIntegerField()

    # Selling price snapshot
    unit_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    # Cost price snapshot
    cost_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    # Item subtotal
    subtotal = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"
