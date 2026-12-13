"""
URL configuration for config project.
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from accounts.views import OwnerLoginView
from rest_framework_simplejwt.views import TokenRefreshView

# Owner order API views
from orders.views import (
    OwnerOrdersListAPIView,
    OwnerOrderStatusUpdateAPIView,
    MonthlyProfitAPIView,
)


urlpatterns = [

    # Django Admin
    path('admin/', admin.site.urls),

    # Products
    path('api/', include('products.urls')),

    # Categories
    path('api/', include('categories.urls')),

    # Authentication
    path('api-auth/', include('rest_framework.urls')),

    # Owner Login
    path(
        'api/owner/login/',
        OwnerLoginView.as_view()
    ),

    # JWT Refresh
    path(
        'api/owner/refresh/',
        TokenRefreshView.as_view()
    ),

    # Existing Orders URLs
    path(
        'api/orders/',
        include('orders.urls')
    ),

    # --------------------------------------------------
    # OWNER ORDERS - FRONTEND COMPATIBILITY
    # --------------------------------------------------

    # GET: Fetch owner orders
    path(
        'api/owner/orders/',
        OwnerOrdersListAPIView.as_view(),
        name='owner-orders-direct'
    ),

    # PATCH: Update order status/payment status
    path(
        'api/owner/orders/<int:pk>/',
        OwnerOrderStatusUpdateAPIView.as_view(),
        name='owner-order-update-direct'
    ),

    # Monthly Profit
    path(
        'api/owner/monthly-profit/',
        MonthlyProfitAPIView.as_view(),
        name='owner-monthly-profit-direct'
    ),

    # Feedback
     path("api/feedback/", include("feedback.urls")),

# Customer Authentication
path('api/customer/',include('accounts.urls')),

]


# Media files during development
if settings.DEBUG:

    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )