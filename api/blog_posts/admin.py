from django.contrib import admin

from .models import BlogPost, BlogPostSection, BlogPostSectionParagraph

admin.site.register(BlogPost)
admin.site.register(BlogPostSection)
admin.site.register(BlogPostSectionParagraph)
