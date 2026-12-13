
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import (
    CustomerRegisterSerializer,
    CustomerTokenSerializer,
    OwnerTokenSerializer,
)


# =====================================================
# CUSTOMER REGISTRATION
# =====================================================

class CustomerRegisterAPIView(generics.CreateAPIView):

    serializer_class = CustomerRegisterSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        return Response(
            {
                "message": "Customer registered successfully.",
                "customer": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                    "first_name": user.first_name,
                    "last_name": user.last_name,
                },
            },
            status=status.HTTP_201_CREATED
        )


# =====================================================
# CUSTOMER LOGIN
# =====================================================

class CustomerLoginView(TokenObtainPairView):

    serializer_class = CustomerTokenSerializer
    permission_classes = [AllowAny]


# =====================================================
# OWNER LOGIN
# =====================================================

class OwnerLoginView(TokenObtainPairView):

    serializer_class = OwnerTokenSerializer
    permission_classes = [AllowAny]
