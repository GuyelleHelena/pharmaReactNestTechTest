import type { Medicine, CreateMedicineDto, UpdateMedicineDto } from '../types/medicine'
import apiFetch, { type ApiResponse } from './apiClient';

export async function fetchMedicines(): Promise<ApiResponse<Medicine>> {
    return apiFetch<Medicine>("/medicines");
}

export async function createMedicine(
    data: CreateMedicineDto,
): Promise<ApiResponse<Medicine>> {
    return apiFetch<Medicine>("/medicines", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateMedicine(
    data: UpdateMedicineDto,
): Promise<ApiResponse<Medicine>> {
    return apiFetch<Medicine>(`/medicines/${data.id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteMedicine(
    id: number,
): Promise<ApiResponse<Medicine>> {
    return apiFetch<Medicine>(`/medicines/${id}`, {
    method: "DELETE",
  });
}
