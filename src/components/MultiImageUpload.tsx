import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, X, Image, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedImage {
  id: string;
  file: File;
  url: string;
  name: string;
  size: number;
  type: string;
}

interface MultiImageUploadProps {
  onImagesSelected: (images: UploadedImage[]) => void;
  maxImages?: number;
}

export const MultiImageUpload = ({ onImagesSelected, maxImages = 5 }: MultiImageUploadProps) => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    const newImages: UploadedImage[] = [];
    const remainingSlots = maxImages - images.length;

    for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const id = Math.random().toString(36).substr(2, 9);
        const url = URL.createObjectURL(file);
        newImages.push({
          id,
          file,
          url,
          name: file.name,
          size: file.size,
          type: file.type
        });
      }
    }

    const updatedImages = [...images, ...newImages];
    setImages(updatedImages);
    onImagesSelected(updatedImages);
  };

  const removeImage = (id: string) => {
    const updatedImages = images.filter(img => {
      if (img.id === id) {
        URL.revokeObjectURL(img.url);
        return false;
      }
      return true;
    });
    setImages(updatedImages);
    onImagesSelected(updatedImages);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
  <Card className="bg-card border border-border/50 shadow-medical rounded-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Image className="h-5 w-5" />
          Multiple Image Upload
          <Badge variant="secondary">{images.length}/{maxImages}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {images.length < maxImages && (
          <div
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200",
              "border-medical-secondary hover:border-medical-primary",
              "bg-medical-background hover:bg-medical-muted/30",
              dragActive && "border-medical-primary bg-medical-muted/50"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-10 w-10 mx-auto mb-4 text-medical-secondary" />
            <p className="text-lg font-medium mb-2">Drop ultrasound images here</p>
            <p className="text-sm text-muted-foreground mb-4">
              or click to browse ({maxImages - images.length} slots remaining)
            </p>
            <Button
              variant="medical"
              onClick={() => fileInputRef.current?.click()}
              className="mb-2"
            >
              Browse Files
            </Button>
            <p className="text-xs text-muted-foreground">
              Supports: JPG, PNG, DICOM • Max: 10MB per file
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.dcm"
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
          </div>
        )}

        {images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((image) => (
              <div key={image.id} className="relative group">
                <Card className="bg-card border border-border/50 shadow-medical rounded-xl overflow-hidden">
                  <div className="aspect-video relative">
                    <img
                      src={image.url}
                      alt={image.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200" />
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => removeImage(image.id)}
                        className="h-8 w-8 p-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1">
                      <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <p className="font-medium text-sm truncate" title={image.name}>
                      {image.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(image.size)}
                    </p>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {image.type.split('/')[1].toUpperCase()}
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}

        {images.length > 0 && (
          <div className="flex gap-2 pt-4 border-t">
            <Button variant="medical" className="flex-1">
              Analyze All Images ({images.length})
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                images.forEach(img => URL.revokeObjectURL(img.url));
                setImages([]);
                onImagesSelected([]);
              }}
            >
              Clear All
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};