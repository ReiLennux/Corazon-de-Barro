import {
    Button,
    Label,
    Card,
    FileInput,
    Badge,
    Spinner,
    Alert
} from "flowbite-react";
import { UploadCloud, Trash2, Star, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useGetProductImages } from "../../../hooks/Products/images/useGetProductImages";
import { useRemoveProductImage } from "../../../hooks/Products/images/useRemoveProductImage";
import { useSetPrimaryImage } from "../../../hooks/Products/images/useSetPrimaryImage";
import { useUploadProductImages } from "../../../hooks/Products/images/useUploadProductImages";

export default function ImageManager({ images, onChange, disabled = false, productId }) {
    const [primaryImageIndex, setPrimaryImageIndex] = useState(0);
    const [loadedImages, setLoadedImages] = useState([]);

    const { productImages, loading: loadingGet, error: errorGet } = useGetProductImages();
    const { removeImage, loading: loadingRemove, error: errorRemove } = useRemoveProductImage();
    const { setPrimaryImage, loading: loadingSetPrimary, error: errorSetPrimary } = useSetPrimaryImage();
    const { uploadProductImage, loading: loadingUpload, error: errorUpload } = useUploadProductImages();

    const isEditing = productId && productId !== 'undefined';

    useEffect(() => {
        if (isEditing) {
            loadImagesFromBackend();
        }
    }, [productId]);

    const loadImagesFromBackend = async () => {
        try {
            const response = await productImages(productId);

            if (response && response.isSuccess && response.result) {
                setLoadedImages(response.result);

                const primaryIndex = response.result.findIndex(img => img.isPrimary);
                if (primaryIndex !== -1) {
                    setPrimaryImageIndex(primaryIndex);
                }
            } else {
                console.error("Respuesta del backend sin estructura esperada:", response);
                setLoadedImages([]);
            }
        } catch (err) {
            console.error("Error loading images:", err);
            setLoadedImages([]);
        }
    };

    const handleFileChange = async (e) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);

            if (isEditing) {
                for (const file of newFiles) {
                    try {
                        await uploadProductImage(productId, file);
                    } catch (err) {
                        console.error("Error uploading image:", err);
                    }
                }
                await loadImagesFromBackend();
            } else {
                onChange([...images, ...newFiles]);
            }
        }
    };

    const handleRemoveImage = async (index) => {
        if (isEditing) {
            const imageToRemove = loadedImages[index];
            try {
                await removeImage(imageToRemove.productImageId);
                await loadImagesFromBackend();
            } catch (err) {
                console.error("Error removing image:", err);
            }
        } else {
            const newImages = images.filter((_, i) => i !== index);
            onChange(newImages);

            if (primaryImageIndex >= newImages.length) {
                setPrimaryImageIndex(Math.max(0, newImages.length - 1));
            } else if (primaryImageIndex > index) {
                setPrimaryImageIndex(primaryImageIndex - 1);
            }
        }
    };

    const handleSetPrimary = async (index) => {
        if (isEditing) {
            const imageToSetPrimary = loadedImages[index];
            try {
                await setPrimaryImage(imageToSetPrimary.productImageId, productId);
                setPrimaryImageIndex(index);
                await loadImagesFromBackend();
            } catch (err) {
                console.error("Error setting primary image:", err);
            }
        } else {
            setPrimaryImageIndex(index);
        }
    };

    const isLoading = loadingGet || loadingRemove || loadingSetPrimary || loadingUpload;
    const error = errorGet || errorRemove || errorSetPrimary || errorUpload;

    const displayImages = isEditing ? loadedImages : images;

    return (
        <Card>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Imágenes del producto
                    </h3>
                    <Badge color="info">
                        {displayImages.length} {displayImages.length === 1 ? 'imagen' : 'imágenes'}
                    </Badge>
                </div>

                {error && (
                    <Alert color="failure" icon={AlertCircle}>
                        <span className="font-medium">Error:</span> {error}
                    </Alert>
                )}

                {loadingGet ? (
                    <div className="flex justify-center items-center py-12">
                        <Spinner size="xl"color="warning" />
                    </div>
                ) : (
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span>Haz clic en la estrella para marcar la imagen principal</span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            <Label
                                htmlFor="dropzone-file"
                                className={`aspect-square w-full cursor-pointer flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-gray-400 transition-colors dark:bg-gray-800 hover:dark:bg-gray-700 ${(disabled || isLoading) ? 'opacity-50 cursor-not-allowed ' : ''
                                    }`}
                            >
                                {loadingUpload ? (
                                    <Spinner size="md" color="warning" />
                                ) : (
                                    <>
                                        <UploadCloud className="h-8 w-8 text-gray-400 mb-2" />
                                        <p className="text-xs text-gray-500 font-semibold text-center px-2">
                                            Agregar
                                        </p>
                                        <p className="text-xs text-gray-400 text-center px-2">
                                            imágenes
                                        </p>
                                    </>
                                )}
                                <FileInput
                                    id="dropzone-file"
                                    className="hidden"
                                    multiple
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    disabled={disabled || isLoading}
                                />
                            </Label>

                            {displayImages.map((file, index) => {
                                const imageUrl = isEditing
                                    ? file.imageUrl
                                    : (typeof file === "string" ? file : URL.createObjectURL(file));

                                const isPrimary = isEditing
                                    ? file.isPrimary
                                    : (index === primaryImageIndex);

                                return (
                                    <div
                                        key={isEditing ? file.productImageId : index}
                                        className={`relative group rounded-lg overflow-hidden border-2 transition-all ${isPrimary
                                            ? 'border-amber-500 shadow-lg'
                                            : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <div className="aspect-square w-full ">
                                            <img
                                                src={imageUrl}
                                                alt={`preview-${index}`}
                                                className="object-cover w-full h-full "
                                            />
                                        </div>

                                        {isPrimary && (
                                            <div className="absolute top-2 left-2 z-10">
                                                <Badge color="warning" className="flex items-center gap-1">
                                                    <Star className="h-3 w-3 fill-current" />
                                                    Principal
                                                </Badge>
                                            </div>
                                        )}

                                        <div className="absolute inset-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                                            {!isPrimary && (
                                                <Button
                                                    size="sm"
                                                    color="warning"
                                                    onClick={() => handleSetPrimary(index)}
                                                    disabled={disabled || isLoading}
                                                    className="shadow-lg"
                                                >
                                                    {loadingSetPrimary ? (
                                                        <Spinner size="sm" color="warning" />
                                                    ) : (
                                                        <Star className="h-6 w-6 text-amber-500" />
                                                    )}
                                                </Button>
                                            )}
                                            <Button
                                                size="sm"
                                                color="failure"
                                                onClick={() => handleRemoveImage(index)}
                                                disabled={disabled || isLoading}
                                                className="shadow-lg"
                                            >
                                                {loadingRemove ? (
                                                    <Spinner size="sm" color="warning" />
                                                ) : (
                                                    <Trash2 className="h-6 w-6 text-red-500" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
}