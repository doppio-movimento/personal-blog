from django.urls import path

from . import views

urlpatterns = [
    path(
        "api/get_art",
        views.ArtworkList.as_view(),
        name="get_art",
    ),
]
