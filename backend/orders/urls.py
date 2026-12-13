
from django.urls import path

from .views import (
    OrderCreateAPIView,
    CustomerOrdersListAPIView,
    CustomerOrderDetailAPIView,
    OwnerOrdersListAPIView,
    MonthlyProfitAPIView,
    OwnerOrderStatusUpdateAPIView,
)


urlpatterns = [

    # ========================================================
    # CUSTOMER CHECKOUT
    # POST /api/orders/create/
    # ========================================================

    path(
        "create/",
        OrderCreateAPIView.as_view(),
        name="create-order"
    ),

    # ========================================================
    # CUSTOMER ORDER HISTORY
    # GET /api/orders/my-orders/
    # ========================================================

    path(
        "my-orders/",
        CustomerOrdersListAPIView.as_view(),
        name="customer-orders"
    ),

    # ========================================================
    # CUSTOMER ORDER DETAIL
    # GET /api/orders/my-orders/1/
    # Customer can access own order only
    # ========================================================

    path(
        "my-orders/<int:pk>/",
        CustomerOrderDetailAPIView.as_view(),
        name="customer-order-detail"
    ),

    # ========================================================
    # OWNER ORDERS
    # GET /api/orders/owner/
    # ========================================================

    path(
        "owner/",
        OwnerOrdersListAPIView.as_view(),
        name="owner-orders"
    ),

    # Existing frontend compatibility
    # GET /api/orders/owner/orders/
    path(
        "owner/orders/",
        OwnerOrdersListAPIView.as_view(),
        name="owner-orders-list"
    ),

    # ========================================================
    # OWNER MONTHLY PROFIT
    # GET /api/orders/owner/monthly-profit/
    # ========================================================

    path(
        "owner/monthly-profit/",
        MonthlyProfitAPIView.as_view(),
        name="monthly-profit"
    ),

    # ========================================================
    # OWNER ORDER STATUS UPDATE
    # PATCH /api/orders/owner/1/update-status/
    # ========================================================

    path(
        "owner/<int:pk>/update-status/",
        OwnerOrderStatusUpdateAPIView.as_view(),
        name="owner-order-status-update"
    ),

]
