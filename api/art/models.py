from django.db import models

class Artwork(models.Model):
    image = models.ImageField(upload_to="art", null=True)
    title = models.CharField(max_length=100)
    description = models.TextField(null=True)

    def __str__(self):
        return f"{self.title}"
