from rest_framework.serializers import ModelSerializer, SerializerMethodField
from .models import Photograph

class PhotographSerializer(ModelSerializer):
    image_url = SerializerMethodField()
    label = SerializerMethodField()
    color = SerializerMethodField()

    def get_image_url(self, instance):
        return instance.image.url 

    def get_label(self, instance):
        return instance.category.label

    def get_color(self, instance):
        return instance.category.color

    class Meta:
        model = Photograph
        fields = (
            "image_url",
            "title",
            "description",
            "label",
            "color",
        )
