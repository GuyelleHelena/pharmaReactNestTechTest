import { useQuery } from "@tanstack/react-query";
import { fetchMedicines } from "../../api/medicines";

export const useGetAllMedicineQuery = () => useQuery({
    queryKey: ['medicines'],
    queryFn: fetchMedicines,
    throwOnError: true
})