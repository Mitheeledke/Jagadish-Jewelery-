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
  displayOrder: z.number().min(1),
  active: z.boolean(),
});

type CategoryFormData = z.infer<typeof categorySchema>;

export const CategoryManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);

  const { data: rawCategories, isLoading } = useQuery<any>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get("/categories");
      return res.data;
    },
  });

  const categoriesList: Category[] = Array.isArray(rawCategories)
    ? rawCategories
    : rawCategories?.content || rawCategories?.items || rawCategories?.data || [];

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
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("displayOrder", String(data.displayOrder));
      formData.append("active", String(data.active));

      if (selectedImageFile) {
        formData.append("image", selectedImageFile);
      }

      const res = await api.post("/categories", formData);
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
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("displayOrder", String(data.displayOrder));
      formData.append("active", String(data.active));

      if (selectedImageFile) {
        formData.append("image", selectedImageFile);
      }

      const res = await api.put(`/categories/${id}`, formData);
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
    setSelectedImageFile(null);
    reset({
      name: "",
      description: "",
      displayOrder: (categoriesList.length || 0) + 1,
      active: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setSelectedImageFile(null);
    reset({
      name: cat.name,
      description: cat.description,
      displayOrder: cat.displayOrder,
      active: cat.active ?? true,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setSelectedImageFile(null);
  };

  const onSubmit = (data: CategoryFormData) => {
    if (!editingCategory && !selectedImageFile) {
      toast.error("Image Required", "Please choose an image file to upload for the new category.");
      return;
    }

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
            {categoriesList.map((cat) => {
              const catImg = cat.imageUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";

              return (
                <TableRow key={cat.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={catImg} alt={cat.name} className="w-12 h-12 object-cover border border-gray-200" />
                      <span className="font-mono text-xs font-bold text-[#D4AF37]">#{cat.displayOrder || 1}</span>
                    </div>
                  </TableCell>
                <TableCell>
                  <h4 className="font-serif font-bold text-xs text-[#1E1E1E]">{cat.name}</h4>
                  <span className="text-[10px] text-gray-400 font-mono">{cat.slug}</span>
                </TableCell>
                <TableCell className="max-w-xs text-xs text-gray-600 truncate">{cat.description}</TableCell>
                <TableCell className="font-mono font-bold text-xs">{cat.productCount ?? "—"} Items</TableCell>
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
            );
          })}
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

          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-wider uppercase text-gray-700">
              Banner Image File
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedImageFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-gray-600 file:mr-3 file:py-2 file:px-3 file:border-0 file:bg-[#1E1E1E] file:text-white file:text-[11px] file:font-semibold file:cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">
              {selectedImageFile ? `Selected: ${selectedImageFile.name}` : "Upload a real image file for the category."}
            </p>
          </div>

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

          <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
            <input type="checkbox" {...register("active")} className="w-4 h-4 text-[#D4AF37]" />
            <span>Visible in public catalogue</span>
          </label>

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
