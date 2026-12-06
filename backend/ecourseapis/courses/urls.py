from django.urls import path, include
from rest_framework.routers import DefaultRouter

from courses import views

r = DefaultRouter()
r.register('categories', views.CategoryViewSet)
r.register('courses', views.CourseViewSet)
r.register('lessons', views.LessonViewSet)
r.register('users', views.UserViewSet)

urlpatterns = [
    path('', include(r.urls)),
]