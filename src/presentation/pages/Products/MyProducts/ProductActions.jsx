import { Alert, Button, TableCell, Modal, ModalBody, ModalFooter, ModalHeader, Spinner } from "flowbite-react";
import { Brush, Eye, Trash } from "lucide-react";
import { useState } from "react";
import { useRemoveProduct } from "../../../hooks/Products/useRemoveProduct";

export default function ProductActions({ product }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const { remove, loading, error } = useRemoveProduct();

    const handleDeleteProduct = async () => {
        try {
            const response = await remove(product.productId);
            if (response.isSuccess) {
                setShowDeleteModal(false);
                window.location.reload();
            }
        } catch (err) {
            console.error("Error al eliminar producto:", err);
        }
    };

    return (
        <>
            <TableCell>
                <div className="flex gap-2 flex-wrap justify-start sm:justify-start">
                    <Button
                        color="gray"
                        size="sm"
                        href={`/edit-product/${product.productId}`}
                        title="Editar"
                        className="flex-shrink-0 min-w-[40px] justify-center"
                    >
                        <Brush className="h-4 w-4" />
                        <span className="hidden xl:inline ml-1">Editar</span>
                    </Button>
                    <Button
                        color="failure"
                        size="sm"
                        onClick={() => setShowDeleteModal(true)}
                        title="Eliminar"
                        className="flex-shrink-0 min-w-[40px] justify-center"
                        disabled={loading}
                    >
                        <Trash className="h-4 w-4" />
                        <span className="hidden xl:inline ml-1">Eliminar</span>
                    </Button>
                </div>
            </TableCell>

            <Modal 
                show={showDeleteModal} 
                onClose={() => !loading && setShowDeleteModal(false)} 
                size="md"
                className="p-4"
            >
                <ModalHeader>Confirmar eliminación</ModalHeader>
                <ModalBody>
                    <div className="text-center px-2 sm:px-4">
                        <Trash className="mx-auto mb-4 h-12 w-12 sm:h-14 sm:w-14 text-gray-400" />
                        <h3 className="mb-5 text-base sm:text-lg font-normal text-gray-500 break-words">
                            ¿Estás seguro de que deseas eliminar el producto <strong className="break-words">"{product.name}"</strong>? 
                            Esta acción no se puede deshacer.
                        </h3>
                    </div>
                    {error && (
                        <Alert color="failure" className="mt-4">
                            <p className="text-sm break-words">{error}</p>
                        </Alert>
                    )}
                </ModalBody>
                <ModalFooter className="flex-col sm:flex-row gap-2 sm:gap-0 justify-center sm:justify-end">
                    <Button 
                        color="failure" 
                        onClick={handleDeleteProduct}
                        disabled={loading}
                        className="w-full sm:w-auto order-2 sm:order-1"
                    >
                        {loading ? (
                            <>
                                <Spinner size="sm" className="mr-2" color="warning"/>
                                Eliminando...
                            </>
                        ) : (
                            "Sí, eliminar"
                        )}
                    </Button>
                    <Button 
                        color="gray" 
                        onClick={() => setShowDeleteModal(false)}
                        disabled={loading}
                        className="w-full sm:w-auto order-1 sm:order-2"
                    >
                        Cancelar
                    </Button>
                </ModalFooter>
            </Modal>
        </>
    );
}