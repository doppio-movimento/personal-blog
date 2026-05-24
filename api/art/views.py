from rest_framework.generics import ListAPIView
from .models import Artwork
from .serializers import ArtworkSerializer

class ArtworkList(ListAPIView):
    queryset = Artwork.objects.all()
    serializer_class = ArtworkSerializer
