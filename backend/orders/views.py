
# ============================================================
# SHA'S PLACE - ORDER VIEWS
# ============================================================

from decimal import Decimal

from django.db.models import Sum, F, Q, DecimalField, ExpressionWrapper
from django.db.models.functions import TruncDay

from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework import status

from .models import Order
from .serializers import (
    OrderCreateSerializer,
    OwnerOrderSerializer,
)


# ============================================================
# CUSTOMER CHECKOUT
# ============================================================

class OrderCreateAPIView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        serializer = OrderCreateSerializer(
            data=request.data
        )

        if serializer.is_valid():

            order = serializer.save()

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
# OWNER ORDERS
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

        return Response(serializer.data)


# ============================================================
# AUTOMATIC MONTHLY FINANCIAL REPORT
# ============================================================

class MonthlyProfitAPIView(APIView):

    permission_classes = [IsAdminUser]

    def get(self, request):

        month = request.query_params.get("month")
        year = request.query_params.get("year")

        if not month or not year:

            return Response(
                {"error": "Month and year are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            month = int(month)
            year = int(year)

            if month < 1 or month > 12:

                return Response(
                    {"error": "Invalid month."},
                    status=status.HTTP_400_BAD_REQUEST
                )

        except (ValueError, TypeError):

            return Response(
                {"error": "Invalid month or year."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # ----------------------------------------------------
        # ALL ORDERS FOR THE SELECTED MONTH
        # No order_status or payment_status restriction
        # ----------------------------------------------------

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

        sales = sales_result["total"] or Decimal("0.00")

        # ----------------------------------------------------
        # PRODUCT COST
        # ----------------------------------------------------

        product_cost_result = orders.aggregate(
            total=Sum(
                ExpressionWrapper(
                    F("items__cost_price") *
                    F("items__quantity"),
                    output_field=DecimalField(
                        max_digits=12,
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
            .annotate(day=TruncDay("created_at"))
            .values("day")
            .annotate(
                daily_total=Sum("total_amount"),
                daily_orders=Sum(
                    ExpressionWrapper(
                        F("id") * 0 + 1,
                        output_field=DecimalField(
                            max_digits=12,
                            decimal_places=0
                        )
                    )
                )
            )
            .order_by("day")
        )

        daily_data = []

        for item in daily_sales:

            daily_data.append(
                {
                    "date": item["day"].strftime("%Y-%m-%d"),
                    "sales": float(
                        item["daily_total"] or 0
                    ),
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
# OWNER ORDER STATUS UPDATE
# Retained for compatibility with existing API
# ============================================================

class OwnerOrderStatusUpdateAPIView(APIView):

    permission_classes = [IsAdminUser]

    def patch(self, request, pk):

        try:

            order = Order.objects.get(pk=pk)

        except Order.DoesNotExist:

            return Response(
                {"error": "Order not found."},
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

        if "order_status" in request.data:

            value = request.data.get("order_status")

            if value not in valid_order_statuses:

                return Response(
                    {"error": "Invalid order status."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            order.order_status = value

        if "payment_status" in request.data:

            value = request.data.get("payment_status")

            if value not in valid_payment_statuses:

                return Response(
                    {"error": "Invalid payment status."},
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
