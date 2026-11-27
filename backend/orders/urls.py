from django.urls import path

from .views import (
    OrderCreateAPIView,
    OwnerOrdersListAPIView,
    MonthlyProfitAPIView,
    OwnerOrderStatusUpdateAPIView,
)

urlpatterns = [

    # Customer checkout
    path(
        "create/",
        OrderCreateAPIView.as_view(),
        name="create-order"
    ),

    # Owner orders - existing URL
    path(
        "owner/",
        OwnerOrdersListAPIView.as_view(),
        name="owner-orders"
    ),

    # Owner orders - frontend compatibility URL
    path(
        "owner/orders/",
        OwnerOrdersListAPIView.as_view(),
        name="owner-orders-list"
    ),

    # Monthly profit
    path(
        "owner/monthly-profit/",
        MonthlyProfitAPIView.as_view(),
        name="monthly-profit"
    ),

    # Retained compatibility endpoint
    path(
        "owner/<int:pk>/update-status/",
        OwnerOrderStatusUpdateAPIView.as_view(),
        name="owner-order-status-update"
    ),

]