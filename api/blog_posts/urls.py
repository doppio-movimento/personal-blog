from django.urls import path

from . import views

urlpatterns = [
    path(
        "api/get_blog_previews",
        views.BlogPostPreviewList.as_view(),
        name="get_blog_previews",
    ),
    path(
        "api/get_blog_post/<slug:slug>",
        views.BlogPostRetrieve.as_view(),
        name="get_blog_post",
    ),
    path(
        "api/increment_views",
        views.increment_views,
        name="increment_views",
    ),
]
