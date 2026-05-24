from django.urls import path

from . import views

urlpatterns = [
    path(
        "api/get_photographs",
        views.PhotographList.as_view(),
        name="get_photographs",
    ),
]
