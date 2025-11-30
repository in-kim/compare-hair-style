'use client';

import React, { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  label: string;
  subLabel?: string;
  onFileSelect: (file: File) => void;
  selectedFile?: File | null;
  className?: string;
}

export function UploadZone({
  label,
  subLabel = 'Drag & drop or click to upload',
  onFileSelect,
  selectedFile,
  className,
}: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    onFileSelect(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null as any);
    setPreviewUrl(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div
      className={cn(
        'relative group cursor-pointer transition-all duration-300 ease-in-out',
        'border-2 border-dashed rounded-2xl p-8 text-center',
        'hover:border-artlist-accent-start/50 hover:bg-artlist-gray/50',
        isDragging ? 'border-artlist-accent-start bg-artlist-gray/50 scale-[1.02]' : 'border-white/10',
        previewUrl ? 'border-solid border-artlist-accent-start' : '',
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept="image/*"
        onChange={handleChange}
      />

      {previewUrl ? (
        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-lg overflow-hidden shadow-lg border border-white/10">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            onClick={clearFile}
            className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-sm"
          >
            <X size={16} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-white text-sm font-medium truncate">
              {selectedFile?.name}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 space-y-4">
          <div className={cn(
            "p-4 rounded-full bg-artlist-gray transition-transform duration-300 border border-white/5",
            "group-hover:scale-110 group-hover:rotate-3"
          )}>
            <Upload className="w-8 h-8 text-artlist-text-body group-hover:text-white transition-colors" />
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-white">
              {label}
            </p>
            <p className="text-sm text-artlist-text-body">
              {subLabel}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
