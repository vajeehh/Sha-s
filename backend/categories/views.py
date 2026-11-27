from rest_framework import viewsets
from .models import Category
from .serializers import CategorySerializer
from config.permissions import IsOwnerOrReadOnly
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

class CategoryViewSet(viewsets.ModelViewSet):

    serializer_class = CategorySerializer
    permission_classes = [IsOwnerOrReadOnly]

    def get_queryset(self):

        queryset = Category.objects.all()

        if self.request.user.is_authenticated and self.request.user.is_staff:
            return queryset

        return queryset.filter(is_active=True)
    parser_classes = [
    MultiPartParser,
    FormParser,
    JSONParser
]