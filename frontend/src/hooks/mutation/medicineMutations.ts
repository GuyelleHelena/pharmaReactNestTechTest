import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createMedicine, deleteMedicine, updateMedicine } from "../../api/medicines"

export const useCreateMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMedicine,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medicines'] });
    },
    throwOnError: true
  });
};

export const useUpdateMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMedicine,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medicines'] });
    },
    throwOnError: true
  });
};

export const useDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMedicine,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medicines'] });
    },
    throwOnError: true
  });
};
