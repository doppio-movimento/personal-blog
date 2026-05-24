from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.decorators import api_view
from json import loads
from rest_framework.response import Response

from .models import BlogPost
from .serializers import BlogPostPreviewSerializer, BlogPostSerializer


class BlogPostPreviewList(ListAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostPreviewSerializer


class BlogPostRetrieve(RetrieveAPIView):
    lookup_field = "slug"
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer

@api_view(["POST"])
def increment_views(request):
    slug = loads(request.body.decode("utf-8"))["slug"]
    post = BlogPost.objects.get(slug=slug)
    post.increment_views()
    post.save()
    return Response({})
