
from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import AuthenticationFailed

User = get_user_model()


# =====================================================
# CUSTOMER REGISTRATION
# =====================================================

class CustomerRegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "password",
        ]

    def validate_email(self, value):
        email = value.strip().lower()

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )

        return email

    def create(self, validated_data):
        password = validated_data.pop("password")

        user = User(**validated_data)
        user.set_password(password)

        # Customers must never become staff through registration
        user.is_staff = False
        user.is_superuser = False
        user.is_active = True

        user.save()

        return user


# =====================================================
# OWNER LOGIN
# =====================================================

class OwnerTokenSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):

        if not user.is_staff:
            raise AuthenticationFailed(
                "Only authorized owners can access the dashboard."
            )

        return super().get_token(user)


# =====================================================
# CUSTOMER LOGIN
# =====================================================

class CustomerTokenSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):

        if user.is_staff:
            raise AuthenticationFailed(
                "Please use the owner login."
            )

        return super().get_token(user)

    def validate(self, attrs):
        data = super().validate(attrs)

        if self.user.is_staff:
            raise AuthenticationFailed(
                "Please use the owner login."
            )

        return data
