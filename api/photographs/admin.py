from django.contrib import admin
from .models import Photograph, PhotographCategory

admin.site.register(PhotographCategory)
admin.site.register(Photograph)
