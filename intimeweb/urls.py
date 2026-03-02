from django.contrib import admin
from django.urls import path, re_path
from django.views.generic import TemplateView
from django.conf import settings
from django.conf.urls.static import static
import os
from . import views


urlpatterns = [
    # админка (по желанию)
    path('admin/', admin.site.urls),
    path('api/cta/', views.cta_view),
    # SPA — ТОЛЬКО для страниц
    re_path(r'^(?!static/|assets/|fonts/).*$', TemplateView.as_view(template_name="index.html")),
]

# static файлы (ТОЛЬКО при DEBUG=True)
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static('/assets/', document_root=os.path.join(settings.BASE_DIR, 'static/assets'))
    urlpatterns += static('/fonts/', document_root=os.path.join(settings.BASE_DIR, 'static/fonts'))