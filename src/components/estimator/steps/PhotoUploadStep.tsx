import { useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Camera, Upload, X, Image } from 'lucide-react';
import type { EstimatorState } from '@/hooks/useEstimatorState';

interface PhotoUploadStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const PhotoUploadStep = ({ state, updateState, onNext, onBack }: PhotoUploadStepProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files).filter(
      (f) => f.type.startsWith('image/') && f.size <= 10 * 1024 * 1024 // 10MB max
    );
    const newUrls = newFiles.map((f) => URL.createObjectURL(f));

    updateState({
      photoFiles: [...state.photoFiles, ...newFiles],
      photoUrls: [...state.photoUrls, ...newUrls],
    });
  }, [state.photoFiles, state.photoUrls, updateState]);

  const removePhoto = (index: number) => {
    URL.revokeObjectURL(state.photoUrls[index]);
    updateState({
      photoFiles: state.photoFiles.filter((_, i) => i !== index),
      photoUrls: state.photoUrls.filter((_, i) => i !== index),
    });
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-2">
        <Camera className="w-6 h-6 text-accent" />
        <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground">
          Upload Photos
        </h2>
      </div>
      <p className="text-muted-foreground mb-8">
        Want a more accurate estimate? Upload photos of your windows or space. This is optional but helps our team prepare a more precise quote.
      </p>

      {/* Drop zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-border rounded-xl p-10 text-center cursor-pointer hover:border-accent hover:bg-muted/50 transition-all"
      >
        <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm font-medium text-foreground mb-1">
          Drag &amp; drop photos here
        </p>
        <p className="text-xs text-muted-foreground">
          or click to browse · JPG, PNG up to 10MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Preview grid */}
      {state.photoUrls.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3 mt-6">
          {state.photoUrls.map((url, index) => (
            <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border border-border">
              <img loading="lazy" decoding="async" src={url} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removePhoto(index);
                }}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-foreground/70 text-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between mt-10">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onNext}>
          {state.photoUrls.length > 0 ? 'Continue' : 'Skip & Continue'}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default PhotoUploadStep;
