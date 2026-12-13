from rest_framework import serializers
from .models import CustomerFeedback


class CustomerFeedbackSerializer(serializers.ModelSerializer):

    class Meta:
        model = CustomerFeedback

        fields = [
            "id",
            "name",
            "rating",
            "message",
            "created_at",
        ]

    def validate_rating(self, value):

        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )

        return value