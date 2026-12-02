
from django.db import models
from django.utils.text import slugify


class Product(models.Model):

    # Product name
    name = models.CharField(max_length=200)

    # Unique URL slug
    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True
    )

    # Product description
    description = models.TextField()

    # Product purchase / manufacturing cost
    cost_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    # Selling price
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    # Discounted price
    offer_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True
    )

    # Available stock
    stock = models.PositiveIntegerField(default=0)

    # Featured product
    featured = models.BooleanField(default=False)

    # Product availability
    is_active = models.BooleanField(default=True)

    # Product timestamps
    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    # Product category
    category = models.ForeignKey(
        'categories.Category',
        on_delete=models.PROTECT,
        related_name='products'
    )

    # Automatically generate unique slug
    def save(self, *args, **kwargs):

        if not self.slug:

            base_slug = slugify(self.name)
            slug = base_slug
            counter = 1

            while Product.objects.filter(
                slug=slug
            ).exclude(pk=self.pk).exists():

                slug = f"{base_slug}-{counter}"
                counter += 1

            self.slug = slug

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class ProductImage(models.Model):

    # Link image to product
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='images'
    )

    # Product image upload
    image = models.ImageField(
        upload_to='products/'
    )

    # Image description
    alt_text = models.CharField(
        max_length=200,
        blank=True
    )

    # Primary product image
    is_primary = models.BooleanField(default=False)

    # Image creation timestamp
    created_at = models.DateTimeField(auto_now_add=True)

    # Automatically manage primary image
    def save(self, *args, **kwargs):

        if self.is_primary:

            ProductImage.objects.filter(
                product=self.product,
                is_primary=True
            ).exclude(
                pk=self.pk
            ).update(
                is_primary=False
            )

        elif not ProductImage.objects.filter(
            product=self.product,
            is_primary=True
        ).exclude(
            pk=self.pk
        ).exists():

            self.is_primary = True

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.product.name} Image"
