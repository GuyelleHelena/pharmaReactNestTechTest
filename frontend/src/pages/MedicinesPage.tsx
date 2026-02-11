import { useState } from "react";
import { MedicineForm } from "../components/MedicineForm";
import {
  useCreateMutation,
  useDeleteMutation,
} from "../hooks/mutation/medicineMutations";
import { useGetAllMedicineQuery } from "../hooks/queries/medicineQueries";
import { EditableMedicineRow } from "../components/EditableMedicineRow";
import { ConfirmModal } from "../components/ConfirmDeleteModal";
import React from "react";

export function MedicinesPage() {
  const { data: medicines, isLoading, error } = useGetAllMedicineQuery();
  const createMedicineMutation = useCreateMutation();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const deleteMutation = useDeleteMutation();

  const handleDelete = () => {
    if (deletingId) {
      deleteMutation.mutate(Number(deletingId));
      setIsDeleteOpen(false);
    }
  };

  const handleCancel = () => {
    setIsDeleteOpen(false)
  }


  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading medicines</p>;

  return (
    <div>
      <MedicineForm onSubmit={createMedicineMutation.mutate} />

      <ul>
        {medicines?.data &&
          Array.isArray(medicines?.data) &&
          medicines?.data.map((medicine) => (
            <React.Fragment key={medicine.id}>
              <EditableMedicineRow
                key={medicine.id}
                medicine={medicine}
                isEditing={editingId === medicine.id}
                onEdit={() => setEditingId(medicine.id)}
                onCancel={() => setEditingId(null)}
              />

              <button
                onClick={() => {
                  setDeletingId(medicine.id);
                  setIsDeleteOpen(true);
                }}
              >
                Delete
              </button>
              {
                isDeleteOpen &&
                <ConfirmModal
                    isOpen={isDeleteOpen}
                    title="Delete medicine"
                    message={`Are you sure you want to delete "${medicine.name}"?`}
                    confirmLabel="Yes, delete"
                    cancelLabel="Cancel"
                    isLoading={deleteMutation.isPending}
                    onConfirm={handleDelete}
                    onCancel={handleCancel}
                />
              }
              
            </React.Fragment>
          ))}
      </ul>
    </div>
  );
}
