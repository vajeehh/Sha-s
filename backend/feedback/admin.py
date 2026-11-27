
from django.contrib import admin
from .models import CustomerFeedback


@admin.register(CustomerFeedback)
class CustomerFeedbackAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "rating",
        "is_approved",
        "created_at",
    )

    list_filter = (
        "rating",
        "is_approved",
        "created_at",
    )

    search_fields = (
        "name",
        "message",
    )

    list_editable = (
        "is_approved",
    )

    ordering = ("-created_at",)
