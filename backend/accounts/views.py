from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import OwnerTokenSerializer


class OwnerLoginView(TokenObtainPairView):

    serializer_class = OwnerTokenSerializer