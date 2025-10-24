'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { X, RotateCcw, Check, Square, Circle } from 'lucide-react';

interface ImageCropperProps {
  imageFile: File;
  onCropComplete: (croppedFile: File) => void;
  onCancel: () => void;
}

type CropShape = 'rectangle' | 'circle';

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function ImageCropper({ imageFile, onCropComplete, onCancel }: ImageCropperProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [cropShape, setCropShape] = useState<CropShape>('rectangle');
  const [cropArea, setCropArea] = useState<CropArea>({ x: 0, y: 0, width: 200, height: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [canvasDimensions, setCanvasDimensions] = useState({ width: 0, height: 0 });

  // Load image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      if (imageRef.current) {
        imageRef.current.src = img.src;
        
        // Calculate canvas size to fit container while maintaining aspect ratio
        const maxWidth = 600;
        const maxHeight = 400;
        const aspectRatio = img.width / img.height;
        
        let canvasWidth = maxWidth;
        let canvasHeight = maxWidth / aspectRatio;
        
        if (canvasHeight > maxHeight) {
          canvasHeight = maxHeight;
          canvasWidth = maxHeight * aspectRatio;
        }
        
        setCanvasDimensions({ width: canvasWidth, height: canvasHeight });
        setImageDimensions({ width: img.width, height: img.height });
        
        // Set initial crop area to center
        const initialSize = Math.min(canvasWidth, canvasHeight) * 0.6;
        setCropArea({
          x: (canvasWidth - initialSize) / 2,
          y: (canvasHeight - initialSize) / 2,
          width: initialSize,
          height: cropShape === 'circle' ? initialSize : initialSize
        });
        
        setImageLoaded(true);
      }
    };
    
    const url = URL.createObjectURL(imageFile);
    img.src = url;
    
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [imageFile, cropShape]);

  // Draw on canvas
  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    
    if (!canvas || !img || !imageLoaded) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw image
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    
    // Draw overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Clear crop area
    ctx.globalCompositeOperation = 'destination-out';
    
    if (cropShape === 'circle') {
      ctx.beginPath();
      ctx.arc(
        cropArea.x + cropArea.width / 2,
        cropArea.y + cropArea.height / 2,
        cropArea.width / 2,
        0,
        2 * Math.PI
      );
      ctx.fill();
    } else {
      ctx.fillRect(cropArea.x, cropArea.y, cropArea.width, cropArea.height);
    }
    
    // Reset composite operation
    ctx.globalCompositeOperation = 'source-over';
    
    // Draw crop border
    ctx.strokeStyle = '#C9A860';
    ctx.lineWidth = 2;
    
    if (cropShape === 'circle') {
      ctx.beginPath();
      ctx.arc(
        cropArea.x + cropArea.width / 2,
        cropArea.y + cropArea.height / 2,
        cropArea.width / 2,
        0,
        2 * Math.PI
      );
      ctx.stroke();
    } else {
      ctx.strokeRect(cropArea.x, cropArea.y, cropArea.width, cropArea.height);
    }
    
    // Draw resize handles for rectangle
    if (cropShape === 'rectangle') {
      const handleSize = 8;
      ctx.fillStyle = '#C9A860';
      
      // Corner handles
      const handles = [
        { x: cropArea.x - handleSize / 2, y: cropArea.y - handleSize / 2 },
        { x: cropArea.x + cropArea.width - handleSize / 2, y: cropArea.y - handleSize / 2 },
        { x: cropArea.x - handleSize / 2, y: cropArea.y + cropArea.height - handleSize / 2 },
        { x: cropArea.x + cropArea.width - handleSize / 2, y: cropArea.y + cropArea.height - handleSize / 2 }
      ];
      
      handles.forEach(handle => {
        ctx.fillRect(handle.x, handle.y, handleSize, handleSize);
      });
    }
  }, [cropArea, cropShape, imageLoaded]);

  // Redraw when crop area changes
  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  // Mouse event handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Check if clicking on resize handle (rectangle only)
    if (cropShape === 'rectangle') {
      const handleSize = 8;
      const handles = [
        { x: cropArea.x - handleSize / 2, y: cropArea.y - handleSize / 2, type: 'nw' },
        { x: cropArea.x + cropArea.width - handleSize / 2, y: cropArea.y - handleSize / 2, type: 'ne' },
        { x: cropArea.x - handleSize / 2, y: cropArea.y + cropArea.height - handleSize / 2, type: 'sw' },
        { x: cropArea.x + cropArea.width - handleSize / 2, y: cropArea.y + cropArea.height - handleSize / 2, type: 'se' }
      ];
      
      for (const handle of handles) {
        if (x >= handle.x && x <= handle.x + handleSize && y >= handle.y && y <= handle.y + handleSize) {
          setIsResizing(true);
          setDragStart({ x, y });
          return;
        }
      }
    }
    
    // Check if clicking inside crop area for dragging
    const isInsideCrop = cropShape === 'circle'
      ? Math.sqrt(Math.pow(x - (cropArea.x + cropArea.width / 2), 2) + Math.pow(y - (cropArea.y + cropArea.height / 2), 2)) <= cropArea.width / 2
      : x >= cropArea.x && x <= cropArea.x + cropArea.width && y >= cropArea.y && y <= cropArea.y + cropArea.height;
    
    if (isInsideCrop) {
      setIsDragging(true);
      setDragStart({ x: x - cropArea.x, y: y - cropArea.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || (!isDragging && !isResizing)) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (isDragging) {
      const newX = Math.max(0, Math.min(x - dragStart.x, canvas.width - cropArea.width));
      const newY = Math.max(0, Math.min(y - dragStart.y, canvas.height - cropArea.height));
      
      setCropArea(prev => ({
        ...prev,
        x: newX,
        y: newY
      }));
    } else if (isResizing && cropShape === 'rectangle') {
      const deltaX = x - dragStart.x;
      const deltaY = y - dragStart.y;
      const minSize = 50;
      
      setCropArea(prev => ({
        ...prev,
        width: Math.max(minSize, Math.min(prev.width + deltaX, canvas.width - prev.x)),
        height: Math.max(minSize, Math.min(prev.height + deltaY, canvas.height - prev.y))
      }));
      
      setDragStart({ x, y });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  // Crop and save image
  const handleCrop = async () => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    
    if (!canvas || !img || !imageLoaded) return;
    
    // Create a new canvas for the cropped image
    const cropCanvas = document.createElement('canvas');
    const cropCtx = cropCanvas.getContext('2d');
    
    if (!cropCtx) return;
    
    // Calculate the actual crop area in the original image coordinates
    const scaleX = imageDimensions.width / canvasDimensions.width;
    const scaleY = imageDimensions.height / canvasDimensions.height;
    
    const actualCropArea = {
      x: cropArea.x * scaleX,
      y: cropArea.y * scaleY,
      width: cropArea.width * scaleX,
      height: cropArea.height * scaleY
    };
    
    if (cropShape === 'circle') {
      const radius = actualCropArea.width / 2;
      cropCanvas.width = actualCropArea.width;
      cropCanvas.height = actualCropArea.height;
      
      // Create circular mask
      cropCtx.beginPath();
      cropCtx.arc(radius, radius, radius, 0, 2 * Math.PI);
      cropCtx.clip();
      
      // Draw the cropped image
      cropCtx.drawImage(
        img,
        actualCropArea.x,
        actualCropArea.y,
        actualCropArea.width,
        actualCropArea.height,
        0,
        0,
        actualCropArea.width,
        actualCropArea.height
      );
    } else {
      cropCanvas.width = actualCropArea.width;
      cropCanvas.height = actualCropArea.height;
      
      // Draw the cropped image
      cropCtx.drawImage(
        img,
        actualCropArea.x,
        actualCropArea.y,
        actualCropArea.width,
        actualCropArea.height,
        0,
        0,
        actualCropArea.width,
        actualCropArea.height
      );
    }
    
    // Convert canvas to blob and create file
    cropCanvas.toBlob((blob) => {
      if (blob) {
        const fileName = `cropped_${cropShape}_${imageFile.name}`;
        const croppedFile = new File([blob], fileName, { type: imageFile.type });
        onCropComplete(croppedFile);
      }
    }, imageFile.type, 0.9);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              ✂️ Cắt ảnh
            </h2>
            <p className="text-sm text-gray-600">
              Chọn vùng ảnh bạn muốn giữ lại
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Crop Shape Selector */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Hình dạng:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setCropShape('rectangle')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  cropShape === 'rectangle'
                    ? 'bg-[#C9A860] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Square className="w-4 h-4" />
                Hình chữ nhật
              </button>
              <button
                onClick={() => setCropShape('circle')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  cropShape === 'circle'
                    ? 'bg-[#C9A860] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Circle className="w-4 h-4" />
                Hình tròn (Logo)
              </button>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="p-6 flex justify-center">
          <div className="relative">
            <canvas
              ref={canvasRef}
              width={canvasDimensions.width}
              height={canvasDimensions.height}
              className="border border-gray-300 rounded-lg cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
            <img
              ref={imageRef}
              className="hidden"
              alt="Source"
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="px-6 pb-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              💡 <strong>Hướng dẫn:</strong> Kéo để di chuyển vùng cắt. 
              {cropShape === 'rectangle' && ' Kéo các góc để thay đổi kích thước.'}
              {cropShape === 'circle' && ' Sử dụng hình tròn cho logo hoặc avatar.'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <X className="w-4 h-4" />
            Hủy
          </button>
          
          <div className="flex gap-3">
            <button
              onClick={() => {
                // Reset crop area
                const initialSize = Math.min(canvasDimensions.width, canvasDimensions.height) * 0.6;
                setCropArea({
                  x: (canvasDimensions.width - initialSize) / 2,
                  y: (canvasDimensions.height - initialSize) / 2,
                  width: initialSize,
                  height: initialSize
                });
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Đặt lại
            </button>
            
            <button
              onClick={handleCrop}
              className="flex items-center gap-2 px-6 py-2 bg-[#C9A860] hover:bg-[#B8975A] text-white rounded-lg font-medium transition-colors"
            >
              <Check className="w-4 h-4" />
              Cắt ảnh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
