from rest_framework.serializers import ModelSerializer, SerializerMethodField
from .models import Artwork

class ArtworkSerializer(ModelSerializer):
    image_url = SerializerMethodField()

    def get_image_url(self, instance):
        return instance.image.url 

    class Meta:
        model = Artwork
        fields = (
            "image_url",
            "title",
            "description",
        )
