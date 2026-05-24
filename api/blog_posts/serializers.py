from rest_framework.serializers import ModelSerializer, SerializerMethodField

from .models import BlogPost, BlogPostSection, BlogPostSectionParagraph


class BlogPostSectionParagraphSerializer(ModelSerializer):
    class Meta:
        model = BlogPostSectionParagraph
        fields = (
            "number",
            "text",
        )


class BlogPostSectionSerializer(ModelSerializer):
    paragraphs = SerializerMethodField()

    def get_paragraphs(self, instance):
        return BlogPostSectionParagraphSerializer(instance.paragraphs, many=True).data

    class Meta:
        model = BlogPostSection
        fields = (
            "header",
            "number",
            "paragraphs",
        )


class BaseBlogPostSerializer(ModelSerializer):
    banner_url = SerializerMethodField()
    thumbnail_url = SerializerMethodField()
    time_created = SerializerMethodField()
    time_updated = SerializerMethodField()

    def get_banner_url(self, instance):
        return instance.banner_image.url

    def get_thumbnail_url(self, instance):
        return instance.thumbnail_image.url

    def get_time_created(self, instance):
        return instance.created_at.strftime("%m/%d/%Y")

    def get_time_updated(self, instance):
        return instance.updated_at.strftime("%m/%d/%Y")

    class Meta:
        model = BlogPost
        fields = (
            "title",
            "description",
            "topic",
            "banner_url",
            "thumbnail_url",
            "time_created",
            "time_updated",
            "views",
            "slug",
        )


class BlogPostSerializer(BaseBlogPostSerializer):
    sections = SerializerMethodField()

    def get_sections(self, instance):
        return BlogPostSectionSerializer(instance.sections, many=True).data

    class Meta(BaseBlogPostSerializer.Meta):
        fields = BaseBlogPostSerializer.Meta.fields + ("sections",)


class BlogPostPreviewSerializer(BaseBlogPostSerializer):
    class Meta(BaseBlogPostSerializer.Meta):
        fields = BaseBlogPostSerializer.Meta.fields + ("slug",)
