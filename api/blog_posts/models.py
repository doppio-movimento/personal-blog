from django.db import models
from django.core.validators import MinValueValidator


class LowercaseSlugField(models.SlugField):
    def get_prep_value(self, value):
        value = super().get_prep_value(value)
        return value if value is None else value.lower()


class BlogPost(models.Model):
    title = models.CharField(max_length=100, null=True)
    slug = LowercaseSlugField(max_length=100, unique=True, null=True)
    description = models.TextField(null=True)
    topic = models.CharField(max_length=100, null=True)  # should be a choice field
    banner_image = models.ImageField(upload_to="blog_post_banners", null=True)
    thumbnail_image = models.ImageField(upload_to="blog_post_thumbs", null=True)
    favorited = models.BooleanField(null=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, null=True)
    views = models.IntegerField(default=0, validators=[MinValueValidator(0)])

    def increment_views(self):
        self.views += 1

    def __str__(self):
        return f"{self.title} ({self.created_at})"


class BlogPostSection(models.Model):
    header = models.CharField(max_length=200, null=True)
    number = models.IntegerField()
    blog_post = models.ForeignKey(
        BlogPost, on_delete=models.CASCADE, related_name="sections"
    )

    def __str__(self):
        return f"{self.blog_post.title}: Section {self.number} {self.header}"


class BlogPostSectionParagraph(models.Model):
    text = models.TextField(null=True)
    section = models.ForeignKey(
        BlogPostSection, on_delete=models.CASCADE, related_name="paragraphs"
    )
    number = models.IntegerField()

    def __str__(self):
        return f"Paragraph Number {self.number} from {self.section.blog_post.title} Section {self.section.number} ({self.section.header})"
