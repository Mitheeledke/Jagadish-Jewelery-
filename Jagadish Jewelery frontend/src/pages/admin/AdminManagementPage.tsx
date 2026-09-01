import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Users, Shield, Edit2, CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Modal } from "../../components/ui/Modal";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { AdminUser, AdminRole } from "../../types";
import { useToast } from "../../context/ToastContext";

const adminSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  password: z.string(),
  role: z.enum(["SUPER_ADMIN", "CATALOGUE_MANAGER", "VIEWER"]),
  status: z.enum(["ACTIVE", "INACTIVE"]),
});

type AdminFormData = z.infer<typeof adminSchema>;

export const AdminManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);

  const { data: admins, isLoading } = useQuery<AdminUser[]>({
    queryKey: ["admins"],
    queryFn: async () => {
      const res = await api.get("/admins");
      return res.data;
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdminFormData>({
    resolver: zodResolver(adminSchema),
  });

  const createMutation = useMutation({
    mutationFn: async (data: AdminFormData) => {
      const res = await api.post("/admins", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Staff Account Created", "New admin user added.");
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: AdminFormData }) => {
      const res = await api.put(`/admins/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Staff Role Updated", "Admin profile updated.");
      closeModal();
    },
  });

  const openCreateModal = () => {
    setEditingAdmin(null);
    reset({
      name: "",
      email: "",
      password: "",
      role: "CATALOGUE_MANAGER",
      status: "ACTIVE",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (user: AdminUser) => {
    setEditingAdmin(user);
    reset({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      status: user.status === "ACTIVE" ? "ACTIVE" : "INACTIVE",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAdmin(null);
  };

  const onSubmit = (data: AdminFormData) => {
    if (!editingAdmin && data.password.length < 6) {
      toast.error("Password Required", "A new staff account needs a password of at least 6 characters.");
      return;
    }

    const payload = {
      ...data,
      status: data.status.toUpperCase(),
    };
    if (editingAdmin) {
      const { password, ...updatePayload } = payload;
      updateMutation.mutate({ id: editingAdmin.id, data: updatePayload as any });
    } else {
      createMutation.mutate(payload as any);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
            Access Control
          </span>
          <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Admin Staff Management</h1>
        </div>
        <Button variant="gold" size="md" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Staff Account
        </Button>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading staff accounts..." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Staff Member</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role Permissions</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Session</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins?.map((user) => {
              const avatar = user.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80";
              const lastLog = user.lastLoginAt || "-";
              const isActive = user.status === "ACTIVE";

              return (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]" />
                      <span className="font-bold text-xs text-[#1E1E1E]">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="gold" size="sm">{user.role.replace(/_/g, " ")}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 uppercase ${isActive ? "bg-emerald-50 text-emerald-700 border border-emerald-300" : "bg-gray-100 text-gray-600"}`}>
                      {isActive ? "ACTIVE" : "INACTIVE"}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-gray-500 font-mono">
                    {lastLog !== "-" && lastLog ? new Date(lastLog).toLocaleString() : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <button
                      onClick={() => openEditModal(user)}
                      className="p-1.5 text-gray-600 hover:text-[#D4AF37] transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingAdmin ? "Edit Staff Account" : "Add New Staff Account"}
        maxWidth="md"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" {...register("name")} error={errors.name?.message} required />
          <Input label="Email Address" type="email" {...register("email")} error={errors.email?.message} required />
          {!editingAdmin && (
            <Input label="Temporary Password" type="password" {...register("password")} error={errors.password?.message} required />
          )}

          <Select
            label="Role Permissions"
            options={[
              { label: "SUPER ADMIN (Full Access)", value: "SUPER_ADMIN" },
              { label: "CATALOGUE MANAGER (Products & Rates)", value: "CATALOGUE_MANAGER" },
              { label: "VIEWER (Read Only)", value: "VIEWER" },
            ]}
            {...register("role")}
          />

          <Select
            label="Account Status"
            options={[
              { label: "Active", value: "ACTIVE" },
              { label: "Inactive", value: "INACTIVE" },
            ]}
            {...register("status")}
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" isLoading={createMutation.isPending || updateMutation.isPending}>
              Save Staff Account
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
