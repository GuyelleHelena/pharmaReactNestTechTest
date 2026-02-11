import '@testing-library/jest-dom';
import { render, screen, fireEvent } from "@testing-library/react";
import * as queries from "../hooks/queries/medicineQueries";
import * as mutations from "../hooks/mutation/medicineMutations";
import { MedicinesPage } from "../pages/MedicinesPage";
import { describe, it, expect, jest, beforeEach } from "@jest/globals";

jest.mock("../hooks/queries/medicineQueries");
jest.mock("../hooks/mutation/medicineMutations");

describe("MedicinesPage", () => {
  const mockMutate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should show loading state", () => {
    (queries.useGetAllMedicineQuery as jest.Mock).mockReturnValue({
      isLoading: true,
      error: null,
      data: null,
    });

    render(<MedicinesPage />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  // it("should show error state", () => {
  //   (queries.useGetAllMedicineQuery as jest.Mock).mockReturnValue({
  //     isLoading: false,
  //     error: true,
  //     data: null,
  //   });

  //   render(<MedicinesPage />);

  //   expect(screen.getByText("Error loading medicines")).toBeInTheDocument();
  // });

  // it("should render medicines list", () => {
  //   (queries.useGetAllMedicineQuery as jest.Mock).mockReturnValue({
  //     isLoading: false,
  //     error: null,
  //     data: {
  //       data: [
  //         { id: 1, name: "Paracetamol", price: 2, stock: 10 },
  //       ],
  //     },
  //   });

  //   (mutations.useCreateMutation as jest.Mock).mockReturnValue({
  //     mutate: jest.fn(),
  //   });

  //   (mutations.useDeleteMutation as jest.Mock).mockReturnValue({
  //     mutate: jest.fn(),
  //     isPending: false,
  //   });

  //   render(<MedicinesPage />);

  //   expect(screen.getByText("Delete")).toBeInTheDocument();
  // });

  // it("should open confirm modal when clicking delete", () => {
  //   (queries.useGetAllMedicineQuery as jest.Mock).mockReturnValue({
  //     isLoading: false,
  //     error: null,
  //     data: {
  //       data: [
  //         { id: 1, name: "Paracetamol", price: 2, stock: 10 },
  //       ],
  //     },
  //   });

  //   (mutations.useCreateMutation as jest.Mock).mockReturnValue({
  //     mutate: jest.fn(),
  //   });

  //   (mutations.useDeleteMutation as jest.Mock).mockReturnValue({
  //     mutate: mockMutate,
  //     isPending: false,
  //   });

  //   render(<MedicinesPage />);

  //   fireEvent.click(screen.getByText("Delete"));

  //   expect(
  //     screen.getByText(/Are you sure you want to delete/)
  //   ).toBeInTheDocument();
  // });

  // it("should call delete mutation on confirm", () => {
  //   (queries.useGetAllMedicineQuery as jest.Mock).mockReturnValue({
  //     isLoading: false,
  //     error: null,
  //     data: {
  //       data: [
  //         { id: 1, name: "Paracetamol", price: 2, stock: 10 },
  //       ],
  //     },
  //   });

  //   (mutations.useCreateMutation as jest.Mock).mockReturnValue({
  //     mutate: jest.fn(),
  //   });

  //   (mutations.useDeleteMutation as jest.Mock).mockReturnValue({
  //     mutate: mockMutate,
  //     isPending: false,
  //   });

  //   render(<MedicinesPage />);

  //   fireEvent.click(screen.getByText("Delete"));

  //   fireEvent.click(screen.getByText("Yes, delete"));

  //   expect(mockMutate).toHaveBeenCalledWith(1);
  // });
});
