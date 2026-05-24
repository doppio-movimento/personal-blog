from django.conf import settings
from django.conf.urls.static import static
from django.urls import include, path
from django.contrib import admin
from django.views.decorators.csrf import csrf_exempt

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("blog_posts.urls")),
    path("", include("photographs.urls")),
    path("", include("art.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
