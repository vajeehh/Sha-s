
from rest_framework import serializers
from .models import CustomerFeedback


class CustomerFeedbackSerializer(serializers.ModelSerializer):

    class Meta:
        model = CustomerFeedback
        fields = [
            "id",
            "name",
            "message",
            "rating",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "created_at",
        ]

    def validate_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Name is required."
            )

        return value

    def validate_message(self, value):
        value = value.strip()

        if len(value) < 5:
            raise serializers.ValidationError(
                "Feedback must contain at least 5 characters."
            )

        return value

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )

        return value
