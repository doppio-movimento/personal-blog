from django.db import models
from django.core.validators import MinLengthValidator

class PhotographCategory(models.Model):
    label = models.CharField(max_length=100)
    color = models.CharField(max_length=7, validators=[MinLengthValidator(7)])

    def __str__(self):
        return f"{self.label} color = {self.color}"

class Photograph(models.Model):
    category = models.ForeignKey(PhotographCategory, on_delete=models.CASCADE, related_name="photographs", null=True, blank=True)
    image = models.ImageField(upload_to="photographs", null=True)
    title = models.CharField(max_length=100)
    description = models.TextField(null=True)

    def __str__(self):
        return f"{self.title}"
