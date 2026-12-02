
from django.db.models.deletion import ProtectedError

from rest_framework import viewsets, filters, status
from rest_framework.response import Response

from rest_framework.parsers import (
    MultiPartParser,
    FormParser,
    JSONParser
)

from .models import Product, ProductImage

from .serializers import (
    ProductSerializer,
    ProductImageSerializer
)

from config.permissions import IsOwnerOrReadOnly


# ============================================================
# PRODUCT VIEWSET
# ============================================================

class ProductViewSet(viewsets.ModelViewSet):

    serializer_class = ProductSerializer

    permission_classes = [IsOwnerOrReadOnly]

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter
    ]

    search_fields = [
        'name',
        'description',
        'category__name'
    ]

    ordering_fields = [
        'price',
        'created_at',
        'name'
    ]

    # --------------------------------------------------------
    # PRODUCT LIST
    # Owner can see all products
    # Customers can see active products only
    # --------------------------------------------------------

    def get_queryset(self):

        queryset = Product.objects.select_related(
            'category'
        ).prefetch_related('images')

        if (
            self.request.user.is_authenticated
            and self.request.user.is_staff
        ):
            return queryset

        return queryset.filter(is_active=True)

    # --------------------------------------------------------
    # PRODUCT DELETE
    #
    # No existing orders:
    #     Permanently delete product
    #
    # Existing protected orders:
    #     Archive product (is_active=False)
    #
    # Preserve historical order records
    # --------------------------------------------------------

    def destroy(self, request, *args, **kwargs):

        product = self.get_object()

        try:

            product.delete()

            return Response(
                {
                    "deleted": True,
                    "archived": False,
                    "message": "Product deleted permanently."
                },
                status=status.HTTP_200_OK
            )

        except ProtectedError:

            # Preserve products linked to historical orders
            product.is_active = False

            product.save(
                update_fields=['is_active']
            )

            return Response(
                {
                    "deleted": False,
                    "archived": True,
                    "message": (
                        "This product is linked to existing orders. "
                        "It has been archived to preserve order history."
                    )
                },
                status=status.HTTP_200_OK
            )


# ============================================================
# PRODUCT IMAGE VIEWSET
# ============================================================

class ProductImageViewSet(viewsets.ModelViewSet):

    queryset = ProductImage.objects.select_related(
        'product'
    ).all()

    serializer_class = ProductImageSerializer

    permission_classes = [IsOwnerOrReadOnly]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser
    ]
