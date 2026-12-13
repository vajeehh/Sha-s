from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import CustomerFeedback
from .serializers import CustomerFeedbackSerializer


class FeedbackCreateView(generics.CreateAPIView):

    queryset = CustomerFeedback.objects.all()
    serializer_class = CustomerFeedbackSerializer
    permission_classes = [AllowAny]


class FeedbackListView(generics.ListAPIView):

    queryset = CustomerFeedback.objects.filter(
        is_approved=True
    )

    serializer_class = CustomerFeedbackSerializer
    permission_classes = [AllowAny]