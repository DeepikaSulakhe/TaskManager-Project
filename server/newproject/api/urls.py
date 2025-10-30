from django.urls import path
from .views import (
    get_tasks, create_task, task_detail,
    get_categories, create_category, delete_category
)

urlpatterns = [
    # Task endpoints
    path('tasks/', get_tasks, name='get_tasks'),
    path('tasks/create/', create_task, name='create_task'),
    path('tasks/<int:pk>/', task_detail, name='task_detail'),
    
    # Category endpoints
    path('categories/', get_categories, name='get_categories'),
    path('categories/create/', create_category, name='create_category'),
    path('categories/<int:pk>/', delete_category, name='delete_category'),
]