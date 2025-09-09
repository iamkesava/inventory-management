import os
import numpy as np
import pandas as pd
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action
from django.http import FileResponse
from .models import UploadedFile
from .serializers import UploadedFileSerializer


class UploadedFileViewSet(viewsets.ModelViewSet):
    queryset = UploadedFile.objects.all().order_by("-uploaded_at")
    serializer_class = UploadedFileSerializer

    @action(detail=True, methods=["get"])
    def download(self, request, pk=None):
        file_obj = self.get_object()
        response = FileResponse(file_obj.file.open("rb"))
        response["Content-Disposition"] = f'attachment; filename="{file_obj.file.name}"'
        return response

    @action(detail=False, methods=["get"])
    def latest_excel_data(self, request):
        """Return parsed data from the latest uploaded Excel/CSV file."""
        latest_file = self.get_queryset().first()
        if not latest_file:
            return Response({"error": "No files uploaded yet"}, status=404)

        try:
            file_path = latest_file.file.path
            ext = os.path.splitext(file_path)[1].lower()

            # Choose reader based on extension
            if ext == ".csv":
                df = pd.read_csv(file_path)
            else:
                df = pd.read_excel(file_path)

            # ✅ Replace invalid JSON values with None
            df = df.replace({np.nan: None, np.inf: None, -np.inf: None})

            data = df.to_dict(orient="records")

            return Response({
                "file": latest_file.file.url,
                "uploaded_at": latest_file.uploaded_at,
                "data": data,
            })

        except Exception as e:
            return Response({"error": str(e)}, status=500)

