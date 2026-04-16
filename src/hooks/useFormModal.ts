import { useState, useEffect } from "react";

export function useFormModal<TData, TFormData>(
  defaultFormData: TFormData,
  dataToFormMapper?: (item: TData) => TFormData 
) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TData | null>(null);
  const [formData, setFormData] = useState<TFormData>(defaultFormData);

  useEffect(() => {
    if (editingItem && dataToFormMapper) {
      setFormData(dataToFormMapper(editingItem));
    } else {
      setFormData(defaultFormData);
    }
  }, [editingItem]);

  const openNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEdit = (item: TData) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return {
    isModalOpen,
    editingItem,
    formData,
    setFormData,
    openNew,
    openEdit,
    closeModal,
  };
}
