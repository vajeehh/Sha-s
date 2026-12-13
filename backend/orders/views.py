
# ============================================================
# SHA'S - SECURE ORDER MANAGEMENT
# Customer-specific orders
# Owner-only order management
# ============================================================

from decimal import Decimal

from django.db.models import (
    Sum,
    F,
    Q,
    DecimalField,
    ExpressionWrapper,
    Count,
)
from django.db.models.functions import TruncDay

from rest_framework.views import APIView
from rest_framework.permissions import (
    IsAuthenticated,
    IsAdminUser,
)
from rest_framework.response import Response
from rest_framework import status

from .models import Order

from .serializers import (
    OrderCreateSerializer,
    CustomerOrderSerializer,
    OwnerOrderSerializer,
)


# ============================================================
# 1. CUSTOMER CHECKOUT
# Only logged-in customers can place orders
# ============================================================

class OrderCreateAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = OrderCreateSerializer(
            data=request.data
        )

        if serializer.is_valid():

            # Connect order to logged-in customer
            order = serializer.save(
                user=request.user
            )

            return Response(
                {
                    "message": "Order placed successfully!",
                    "order_id": order.id,
                    "order_number": order.order_number,
                    "total_amount": str(order.total_amount),
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# ============================================================
# 2. CUSTOMER ORDER HISTORY
# Customer can see only their own orders
# ============================================================

class CustomerOrdersListAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(
            user=request.user
        ).prefetch_related(
            "items"
        ).order_by("-created_at")

        serializer = CustomerOrderSerializer(
            orders,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


# ============================================================
# 3. CUSTOMER ORDER DETAIL
# Customer cannot access another customer's order
# ============================================================

class CustomerOrderDetailAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            order = Order.objects.prefetch_related(
                "items"
            ).get(
                pk=pk,
                user=request.user
            )

        except Order.DoesNotExist:

            return Response(
                {
                    "error": "Order not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = CustomerOrderSerializer(order)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


# ============================================================
# 4. OWNER ORDERS
# Owner can view all customers' orders
# ============================================================

class OwnerOrdersListAPIView(APIView):

    permission_classes = [IsAdminUser]

    def get(self, request):

        orders = Order.objects.prefetch_related(
            "items"
        ).order_by("-created_at")

        search = request.query_params.get(
            "search", ""
        ).strip()

        if search:

            orders = orders.filter(
                Q(full_name__icontains=search) |
                Q(phone__icontains=search) |
                Q(email__icontains=search) |
                Q(order_number__icontains=search)
            )

        serializer = OwnerOrderSerializer(
            orders,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


# ============================================================
# 5. MONTHLY FINANCIAL REPORT
# Owner-only monthly sales and profit
# ============================================================

class MonthlyProfitAPIView(APIView):

    permission_classes = [IsAdminUser]

    def get(self, request):

        month = request.query_params.get("month")
        year = request.query_params.get("year")

        if not month or not year:

            return Response(
                {
                    "error": "Month and year are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            month = int(month)
            year = int(year)

            if month < 1 or month > 12 or year < 2000:

                return Response(
                    {
                        "error": "Invalid month or year."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

        except (ValueError, TypeError):

            return Response(
                {
                    "error": "Invalid month or year."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # All orders for selected month
        orders = Order.objects.filter(
            created_at__month=month,
            created_at__year=year
        )

        # ----------------------------------------------------
        # TOTAL SALES
        # ----------------------------------------------------

        sales_result = orders.aggregate(
            total=Sum("total_amount")
        )

        sales = (
            sales_result["total"]
            or Decimal("0.00")
        )

        # ----------------------------------------------------
        # PRODUCT COST
        # ----------------------------------------------------

        product_cost_result = orders.aggregate(
            total=Sum(
                ExpressionWrapper(
                    F("items__cost_price") *
                    F("items__quantity"),
                    output_field=DecimalField(
                        max_digits=14,
                        decimal_places=2
                    )
                )
            )
        )

        product_cost = (
            product_cost_result["total"]
            or Decimal("0.00")
        )

        # ----------------------------------------------------
        # GROSS PROFIT
        # ----------------------------------------------------

        gross_profit = sales - product_cost

        # ----------------------------------------------------
        # PROFIT MARGIN
        # ----------------------------------------------------

        if sales > 0:

            profit_margin = (
                gross_profit / sales
            ) * Decimal("100")

        else:

            profit_margin = Decimal("0.00")

        # ----------------------------------------------------
        # ORDER COUNT
        # ----------------------------------------------------

        order_count = orders.count()

        # ----------------------------------------------------
        # DAILY SALES
        # ----------------------------------------------------

        daily_sales = (
            orders
            .annotate(
                day=TruncDay("created_at")
            )
            .values("day")
            .annotate(
                daily_total=Sum("total_amount"),
                daily_orders=Count(
                    "id",
                    distinct=True
                )
            )
            .order_by("day")
        )

        daily_data = []

        for item in daily_sales:

            daily_data.append(
                {
                    "date": item["day"].strftime(
                        "%Y-%m-%d"
                    ),
                    "sales": float(
                        item["daily_total"] or 0
                    ),
                    "orders": item["daily_orders"],
                }
            )

        # ----------------------------------------------------
        # RESPONSE
        # ----------------------------------------------------

        return Response(
            {
                "month": month,
                "year": year,
                "sales": float(sales),
                "product_cost": float(product_cost),
                "gross_profit": float(gross_profit),
                "profit_margin": float(profit_margin),
                "order_count": order_count,
                "daily_sales": daily_data,
            },
            status=status.HTTP_200_OK
        )


# ============================================================
# 6. OWNER ORDER STATUS UPDATE
# Only owner/admin can update order status
# ============================================================

class OwnerOrderStatusUpdateAPIView(APIView):

    permission_classes = [IsAdminUser]

    def patch(self, request, pk):

        try:

            order = Order.objects.get(pk=pk)

        except Order.DoesNotExist:

            return Response(
                {
                    "error": "Order not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        valid_order_statuses = [
            "new",
            "processing",
            "completed",
            "cancelled",
        ]

        valid_payment_statuses = [
            "pending",
            "paid",
        ]

        # Update order status
        if "order_status" in request.data:

            value = request.data.get(
                "order_status"
            )

            if value not in valid_order_statuses:

                return Response(
                    {
                        "error": "Invalid order status."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            order.order_status = value

        # Update payment status
        if "payment_status" in request.data:

            value = request.data.get(
                "payment_status"
            )

            if value not in valid_payment_statuses:

                return Response(
                    {
                        "error": "Invalid payment status."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            order.payment_status = value

        order.save()

        return Response(
            {
                "message": "Order updated successfully!",
                "id": order.id,
                "order_number": order.order_number,
                "order_status": order.order_status,
                "payment_status": order.payment_status,
            },
            status=status.HTTP_200_OK
        )
