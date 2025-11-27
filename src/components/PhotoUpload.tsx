import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, ImageIcon, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PhotoFilter } from "@/pages/Index";
import { toast } from "sonner";

interface PhotoUploadProps {
  photos: string[];
  onPhotosChange: (photos: string[]) => void;
  photoFilter: PhotoFilter;
  onFilterChange: (filter: PhotoFilter) => void;
}

const MAX_PHOTOS = 4;

export const PhotoUpload = ({ photos, onPhotosChange, photoFilter, onFilterChange }: PhotoUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // Check if adding these files would exceed the limit
    if (photos.length + files.length > MAX_PHOTOS) {
      toast.error(`You can only upload up to ${MAX_PHOTOS} photos`);
      return;
    }

    // Validate and process each file
    const validFiles: File[] = [];
    for (const file of files) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image file`);
        continue;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds 5MB size limit`);
        continue;
      }

      validFiles.push(file);
    }

    if (!validFiles.length) return;

    // Read all valid files
    const readers = validFiles.map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((newPhotos) => {
      onPhotosChange([...photos, ...newPhotos]);
      toast.success(`${newPhotos.length} photo${newPhotos.length > 1 ? "s" : ""} uploaded!`);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    });
  };

  const handleRemovePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    onPhotosChange(newPhotos);
    toast.success("Photo removed");
  };

  const canAddMore = photos.length < MAX_PHOTOS;

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Photo Filter */}
      {photos.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-body font-semibold flex items-center gap-2">
            <Palette className="w-4 h-4 text-primary" />
            Photo Filter
          </Label>
          <Select value={photoFilter} onValueChange={onFilterChange}>
            <SelectTrigger className="font-body">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No Filter</SelectItem>
              <SelectItem value="vintage">Vintage</SelectItem>
              <SelectItem value="bw">Black & White</SelectItem>
              <SelectItem value="warm">Warm</SelectItem>
              <SelectItem value="cool">Cool</SelectItem>
              <SelectItem value="vibrant">Vibrant</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Upload Button */}
      {canAddMore && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => fileInputRef.current?.click()}
          className="w-full border-2 border-dashed border-border rounded-xl p-6 hover:border-primary transition-colors bg-muted/30 hover:bg-muted/50"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="w-6 h-6 text-primary" />
            </div>
            <div className="text-center">
              <p className="font-body font-semibold text-foreground text-sm mb-1">
                Click to upload photos
              </p>
              <p className="font-body text-xs text-muted-foreground">
                {photos.length}/{MAX_PHOTOS} photos • JPG, PNG or WEBP (max 5MB each)
              </p>
            </div>
          </div>
        </motion.button>
      )}

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          <AnimatePresence mode="popLayout">
            {photos.map((photo, index) => (
              <motion.div
                key={photo}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                layout
                className="relative rounded-xl overflow-hidden shadow-medium border-2 border-border group"
              >
                <img
                  src={photo}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => handleRemovePhoto(index)}
                  className="absolute top-2 right-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ImageIcon className="w-4 h-4" />
                  <span className="font-body text-xs font-semibold">Photo {index + 1}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {!canAddMore && (
        <p className="text-sm text-muted-foreground text-center font-body">
          Maximum of {MAX_PHOTOS} photos reached
        </p>
      )}
    </div>
  );
};
