
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    CustomerRegisterAPIView,
    CustomerLoginView,
)

urlpatterns = [

    path(
        "register/",
        CustomerRegisterAPIView.as_view(),
        name="customer-register"
    ),

    path(
        "login/",
        CustomerLoginView.as_view(),
        name="customer-login"
    ),

    path(
        "refresh/",
        TokenRefreshView.as_view(),
        name="customer-refresh"
    ),

]
