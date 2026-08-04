import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Edit2, Trash2, Layers } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Modal } from "../../components/ui/Modal";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../../components/ui/Table";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { Category } from "../../types";
import { useToast } from "../../context/ToastContext";

const categorySchema = z.object({
  name: z.string().min(2, "Category name is required"),
  description: z.string().min(5, "Description is required"),
  image: z.string().url("Valid image URL is required"),
  displayOrder: z.number().min(1),
});

type CategoryFormData = z.infer<typeof categorySchema>;

export const CategoryManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);

  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get("/categories");
      return res.data;
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
  });

  const createMutation = useMutation({
    mutationFn: async (data: CategoryFormData) => {
      const res = await api.post("/categories", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category Created", "New gallery category added.");
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: CategoryFormData }) => {
      const res = await api.put(`/categories/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category Updated", "Category specs saved.");
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/categories/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category Deleted", "Category removed.");
      setDeleteCategory(null);
    },
  });

  const openCreateModal = () => {
    setEditingCategory(null);
    reset({
      name: "",
      description: "",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      displayOrder: (categories?.length || 0) + 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    reset({
      name: cat.name,
      description: cat.description,
      image: cat.image,
      displayOrder: cat.displayOrder,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const onSubmit = (data: CategoryFormData) => {
    if (editingCategory) {
      updateMutation.mutate({ id: editingCategory.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
            Gallery Collections
          </span>
          <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Category Management</h1>
        </div>
        <Button variant="gold" size="md" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add New Category
        </Button>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading categories..." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image & Order</TableHead>
              <TableHead>Category Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Item Count</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories?.map((cat) => (
              <TableRow key={cat.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={cat.image} alt={cat.name} className="w-12 h-12 object-cover border border-gray-200" />
                    <span className="font-mono text-xs font-bold text-[#D4AF37]">#{cat.displayOrder}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <h4 className="font-serif font-bold text-xs text-[#1E1E1E]">{cat.name}</h4>
                  <span className="text-[10px] text-gray-400 font-mono">{cat.slug}</span>
                </TableCell>
                <TableCell className="max-w-xs text-xs text-gray-600 truncate">{cat.description}</TableCell>
                <TableCell className="font-mono font-bold text-xs">{cat.productCount} Items</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditModal(cat)}
                      className="p-1.5 text-gray-600 hover:text-[#D4AF37] hover:bg-gray-100 transition-colors"
                      title="Edit Category"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteCategory(cat)}
                      className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingCategory ? "Edit Category" : "Add New Category"}
        maxWidth="md"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Category Name"
            placeholder="e.g. Royal Bridal Harams"
            {...register("name")}
            error={errors.name?.message}
            required
          />

          <Input
            label="Banner Image URL"
            placeholder="https://images.unsplash.com/..."
            {...register("image")}
            error={errors.image?.message}
            required
          />

          <Input
            label="Display Order Sequence"
            type="number"
            {...register("displayOrder", { valueAsNumber: true })}
            error={errors.displayOrder?.message}
            required
          />

          <Textarea
            label="Description"
            rows={3}
            {...register("description")}
            error={errors.description?.message}
            required
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gold"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              Save Category
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={!!deleteCategory}
        onClose={() => setDeleteCategory(null)}
        title="Confirm Category Deletion"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-gray-600">
            Are you sure you want to delete category <strong>{deleteCategory?.name}</strong>?
          </p>
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button variant="outline" onClick={() => setDeleteCategory(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              isLoading={deleteMutation.isPending}
              onClick={() => deleteCategory && deleteMutation.mutate(deleteCategory.id)}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
