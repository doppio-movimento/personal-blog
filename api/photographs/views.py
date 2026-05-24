from rest_framework.generics import ListAPIView
from .models import Photograph
from .serializers import PhotographSerializer

class PhotographList(ListAPIView):
    queryset = Photograph.objects.all()
    serializer_class = PhotographSerializer
