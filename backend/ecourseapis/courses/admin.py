from ckeditor_uploader.widgets import CKEditorUploadingWidget
from django.contrib import admin
from django import forms
from django.db.models import Count
from django.template.response import TemplateResponse
from django.urls import path
from django.utils.safestring import mark_safe

from courses.models import Category, Course, Lesson, Tag


class BaseAdmin(admin.ModelAdmin):
    list_display = ['id', 'subject', 'active', 'created_at', 'updated_at']
    search_fields = ['subject', 'content']
    list_filter = ['id', 'subject', 'created_at']
    readonly_fields = ['image_view']


    def image_view(self, lesson):
        return mark_safe(f'<img src="/static/{lesson.image.name}" width="200"/>')

class CourseAdmin(BaseAdmin):

    class Media:
        css ={
            'all': ('/static/css/styles.css',)
        }

class LessonForm(forms.ModelForm):
    content = forms.CharField(widget=CKEditorUploadingWidget)
    class Meta:
        model=Lesson
        fields = '__all__'

class LessonAdmin(BaseAdmin):
    form = LessonForm

class MyAdminSite(admin.AdminSite):
    site_header = 'eCourseApp'

    def get_urls(self):
        return [
            path('stats/', self.stats_view)
        ] + super().get_urls()

    def stats_view(self, request):
        stats = Category.objects.annotate(count=Count('course__id')).values('id','name','count')

        return TemplateResponse(request, 'admin/stats.html', {
            'stats': stats
        })


admin_site = MyAdminSite()

admin_site.register(Category)
admin_site.register(Course,CourseAdmin)
admin_site.register(Lesson, LessonAdmin)
admin_site.register(Tag)

