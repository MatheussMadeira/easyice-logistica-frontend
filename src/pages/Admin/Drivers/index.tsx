import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { PrimaryButton } from "../../../components/Button";
import { useDrivers } from "../../../hooks/useDrivers";
import { useFormModal } from "../../../hooks/useFormModal";
import { getDriverColumns, type Driver } from "./columns";
import { getDriverFormFields, type DriverFormData } from "./formFields";
import * as S from "../../../styles/pageLayout";

const DEFAULT_DATA: DriverFormData = {
  name: "",
  phone: "",
  password: "",
  role: "DRIVER",
  dailyAllowanceValue: "",
  cnhType: "",
  cnhExpiry: "",
};

export function DriversPage() {
  const {
    items: drivers,
    loading,
    create,
    update,
    toggleActive,
  } = useDrivers();
  const [deletingDriver, setDeletingDriver] = useState<Driver | null>(null);
  const [search, setSearch] = useState("");

  const {
    isModalOpen,
    editingItem,
    formData,
    setFormData,
    openNew,
    openEdit,
    closeModal,
  } = useFormModal<Driver, DriverFormData>(DEFAULT_DATA, (d) => ({
    name: d.name,
    phone: d.phone,
    password: "",
    role: d.role,
    cnhType: "",
    cnhExpiry: "",
    dailyAllowanceValue: d.dailyAllowanceValue?.toString() ?? "0",
  }));

  // ── Derivações ──────────────────────────────
  const stats = useMemo(
    () => ({
      total: drivers.length,
      admins: drivers.filter((d) => d.role === "ADMIN").length,
      drivers: drivers.filter((d) => d.role === "DRIVER").length,
      inactive: drivers.filter((d) => !d.active).length,
    }),
    [drivers]
  );

  const filteredDrivers = useMemo(
    () =>
      drivers.filter(
        (d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.phone
      ),
    [search, drivers]
  );

  const columns = useMemo(
    () => getDriverColumns(openEdit, setDeletingDriver),
    [openEdit]
  );

  const formFields = useMemo(
    () => getDriverFormFields(formData, setFormData, editingItem),
    [formData, editingItem]
  );

  // ── Handlers ────────────────────────────────
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      await update(editingItem._id, formData);
    } else {
      await create(formData);
    }
    closeModal();
  };

  const handleDeleteConfirm = async () => {
    if (!deletingDriver) return;
    await toggleActive(deletingDriver._id);
    setDeletingDriver(null);
  };

  // ── Render ──────────────────────────────────
  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Gestão de Usuários"
          description="Gerencie administradores e motoristas do sistema."
        />
        <PrimaryButton onClick={openNew}>
          <Plus size={20} /> Novo Motorista
        </PrimaryButton>
      </S.HeaderActions>

      <S.StatsRow>
        <S.StatCard>
          <span>Total</span>
          <strong>{stats.total}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Admins</span>
          <strong style={{ color: "#8b5cf6" }}>{stats.admins}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Motoristas</span>
          <strong style={{ color: "#3b82f6" }}>{stats.drivers}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Inativos</span>
          <strong style={{ color: "#ef4444" }}>{stats.inactive}</strong>
        </S.StatCard>
      </S.StatsRow>

      <S.ContentBox>
        <S.Toolbar>
          <S.SearchInput>
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar motorista por nome ou e-mail..."
            />
          </S.SearchInput>
        </S.Toolbar>

        <S.TableWrapper>
          <Table
            columns={columns}
            data={filteredDrivers}
            keyExtractor={(row) => row._id}
            loading={loading}
          />
        </S.TableWrapper>
      </S.ContentBox>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? "Editar Motorista" : "Cadastrar Novo Motorista"}
        onSubmit={handleSubmit}
        submitText={editingItem ? "Salvar Alterações" : "Salvar Motorista"}
        fields={formFields}
      />

      <ConfirmDialog
        isOpen={!!deletingDriver}
        title={
          deletingDriver?.active ? "Desativar Motorista" : "Ativar Motorista"
        }
        description={`Deseja ${
          deletingDriver?.active ? "desativar" : "ativar"
        } o motorista ${deletingDriver?.name}?`}
        confirmText={deletingDriver?.active ? "Desativar" : "Ativar"}
        variant={deletingDriver?.active ? "danger" : "warning"}
        onCancel={() => setDeletingDriver(null)}
        onConfirm={handleDeleteConfirm}
      />
    </S.Container>
  );
}
