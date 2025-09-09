from rest_framework import serializers
from .models import UploadedFile

class UploadedFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UploadedFile
        fields = "__all__"

    def validate_file(self, value):
        if not value.name.endswith((".xls", ".xlsx", ".csv")):
            raise serializers.ValidationError("Only Excel files are allowed (.xls, .xlsx, .csv)")
        return value

