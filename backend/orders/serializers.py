
from decimal import Decimal

from django.db import transaction

from rest_framework import serializers

from products.models import Product
from .models import Order, OrderItem


# ============================================================
# ORDER ITEM INPUT
# ============================================================

class OrderItemInputSerializer(serializers.Serializer):

    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)


# ============================================================
# CUSTOMER CHECKOUT SERIALIZER
# ============================================================

class OrderCreateSerializer(serializers.Serializer):

    full_name = serializers.CharField(max_length=150)

    phone = serializers.CharField(max_length=15)

    email = serializers.EmailField(
        required=False,
        allow_blank=True
    )

    payment_method = serializers.ChoiceField(
        choices=["gpay", "cash"]
    )

    items = OrderItemInputSerializer(many=True)

    # --------------------------------------------------------
    # PHONE VALIDATION
    # --------------------------------------------------------

    def validate_phone(self, value):

        phone = value.strip()

        if not phone.isdigit():
            raise serializers.ValidationError(
                "Phone number must contain digits only."
            )

        if len(phone) != 10:
            raise serializers.ValidationError(
                "Phone number must contain exactly 10 digits."
            )

        return phone

    # --------------------------------------------------------
    # ITEM VALIDATION
    # --------------------------------------------------------

    def validate_items(self, items):

        if not items:
            raise serializers.ValidationError(
                "Order must contain at least one product."
            )

        product_ids = [
            item["product_id"] for item in items
        ]

        if len(product_ids) != len(set(product_ids)):
            raise serializers.ValidationError(
                "Duplicate products are not allowed."
            )

        return items

    # --------------------------------------------------------
    # CREATE ORDER
    # --------------------------------------------------------

    @transaction.atomic
    def create(self, validated_data):

        # Logged-in customer is supplied by the API view
        user = validated_data.pop("user")

        items_data = validated_data.pop("items")

        product_ids = [
            item["product_id"] for item in items_data
        ]

        # Lock products during checkout
        products = Product.objects.select_for_update().filter(
            id__in=product_ids,
            is_active=True
        )

        products_map = {
            product.id: product for product in products
        }

        # Check product availability
        for item in items_data:

            product_id = item["product_id"]

            if product_id not in products_map:

                raise serializers.ValidationError({
                    "items": (
                        f"Product ID {product_id} "
                        "is unavailable."
                    )
                })

        # Check stock
        for item in items_data:

            product = products_map[item["product_id"]]
            quantity = item["quantity"]

            if product.stock < quantity:

                raise serializers.ValidationError({
                    "items": (
                        f"Insufficient stock for "
                        f"{product.name}. "
                        f"Available stock: {product.stock}"
                    )
                })

        # Create customer-linked order
        order = Order.objects.create(
            user=user,
            **validated_data
        )

        order_items = []

        total_amount = Decimal("0.00")

        for item in items_data:

            product = products_map[item["product_id"]]
            quantity = item["quantity"]

            # Selling price
            selling_price = (
                product.offer_price
                if product.offer_price is not None
                and product.offer_price > 0
                else product.price
            )

            subtotal = selling_price * quantity

            # Save product snapshot
            order_items.append(
                OrderItem(
                    order=order,
                    product=product,
                    product_name=product.name,
                    quantity=quantity,
                    unit_price=selling_price,
                    cost_price=product.cost_price,
                    subtotal=subtotal
                )
            )

            total_amount += subtotal

            # Deduct stock
            product.stock -= quantity

            product.save(
                update_fields=["stock"]
            )

        # Save order items
        OrderItem.objects.bulk_create(order_items)

        # Update order total
        order.total_amount = total_amount

        order.save(
            update_fields=["total_amount"]
        )

        return order


# ============================================================
# CUSTOMER ORDER ITEM SERIALIZER
# Never expose internal cost price
# ============================================================

class CustomerOrderItemSerializer(serializers.ModelSerializer):

    class Meta:

        model = OrderItem

        fields = [
            "product_name",
            "quantity",
            "unit_price",
            "subtotal",
        ]


# ============================================================
# CUSTOMER ORDER SERIALIZER
# ============================================================

class CustomerOrderSerializer(serializers.ModelSerializer):

    items = CustomerOrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:

        model = Order

        fields = [
            "id",
            "order_number",
            "full_name",
            "phone",
            "email",
            "payment_method",
            "payment_status",
            "order_status",
            "total_amount",
            "created_at",
            "updated_at",
            "items",
        ]


# ============================================================
# OWNER ORDER ITEM SERIALIZER
# ============================================================

class OwnerOrderItemSerializer(serializers.ModelSerializer):

    class Meta:

        model = OrderItem

        fields = [
            "product_name",
            "quantity",
            "unit_price",
            "cost_price",
            "subtotal",
        ]


# ============================================================
# OWNER ORDER SERIALIZER
# ============================================================

class OwnerOrderSerializer(serializers.ModelSerializer):

    items = OwnerOrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:

        model = Order

        fields = [
            "id",
            "order_number",
            "full_name",
            "phone",
            "email",
            "payment_method",
            "payment_status",
            "order_status",
            "total_amount",
            "created_at",
            "updated_at",
            "items",
        ]
