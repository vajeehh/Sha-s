
from django.db import models


class CustomerFeedback(models.Model):

    name = models.CharField(max_length=150)

    rating = models.PositiveSmallIntegerField()

    message = models.TextField()

    # Owner approval for customer feedback
    is_approved = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.rating} Stars"

    class Meta:
        ordering = ["-created_at"]
