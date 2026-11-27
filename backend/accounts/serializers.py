from rest_framework_simplejwt.serializers import (
    TokenObtainPairSerializer
)
from rest_framework.exceptions import AuthenticationFailed


class OwnerTokenSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):

        if not user.is_staff:
            raise AuthenticationFailed(
                "Only authorized owners can access the dashboard."
            )

        return super().get_token(user)