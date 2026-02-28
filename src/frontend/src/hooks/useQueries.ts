import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Inquiry, Product } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
      price,
      category,
    }: {
      name: string;
      description: string;
      price: number;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addProduct(name, description, price, category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function usePlaceInquiry() {
  const { actor } = useActor();
  return useMutation<
    Inquiry,
    Error,
    {
      name: string;
      phone: string;
      email: string;
      boxType: string;
      quantity: bigint;
      message: string;
    }
  >({
    mutationFn: async ({ name, phone, email, boxType, quantity, message }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.placeInquiry(name, phone, email, boxType, quantity, message);
    },
  });
}
