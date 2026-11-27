
from django.db import models


class CustomerFeedback(models.Model):

    name = models.CharField(max_length=100)

    message = models.TextField(max_length=1000)

    rating = models.PositiveSmallIntegerField(
        default=5
    )

    is_approved = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.name} - {self.rating} Stars"

    class Meta:
        ordering = ["-created_at"]
