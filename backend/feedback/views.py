
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import CustomerFeedback
from .serializers import CustomerFeedbackSerializer


class FeedbackListCreateAPIView(
    generics.ListCreateAPIView
):

    serializer_class = CustomerFeedbackSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return CustomerFeedback.objects.filter(
            is_approved=True
        ).order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(is_approved=True)
