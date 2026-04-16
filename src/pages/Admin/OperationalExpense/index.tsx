import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { PrimaryButton } from "../../../components/Button";
import { useOperationalExpenses } from "../../../hooks/useOperationalExpense";
import { useVehicles } from "../../../hooks/useVehicles";
import { useFormModal } from "../../../hooks/useFormModal";
import {
  getOperationalExpenseColumns,
  type OperationalExpense,
} from "./columns";
import {
  getOperationalExpenseFormFields,
  type OperationalExpenseFormData,
} from "./formFields";
import * as S from "../../../styles/pageLayout";

const DEFAULT_DATA: OperationalExpenseFormData = {
  name: "",
  vehicleId: "",
  category: "",
  amount: "",
  date: "",
};

export function OperationalExpensesPage() {
  const {
    items: expenses,
    loading,
    create,
    update,
    disable,
  } = useOperationalExpenses();

  const { items: vehicles } = useVehicles();

  const [disablingExpense, setDisablingExpense] =
    useState<OperationalExpense | null>(null);
  const [search, setSearch] = useState("");

  const {
    isModalOpen,
    editingItem,
    formData,
    setFormData,
    openNew,
    openEdit,
    closeModal,
  } = useFormModal<OperationalExpense, OperationalExpenseFormData>(
    DEFAULT_DATA,
    (item) => ({
      name: item.name,
      vehicleId: item.vehicle?._id ?? "",
      category: item.category ?? "",
      amount: item.amount?.toString() ?? "",
      date: item.date ? new Date(item.date).toISOString().slice(0, 10) : "",
    })
  );

  // ── Derivações ──────────────────────────────
  const stats = useMemo(
    () => ({
      total: expenses.length,
      uniqueVehicles: new Set(expenses.map((e) => e.vehicle?._id)).size,
    }),
    [expenses]
  );

  const filteredExpenses = useMemo(
    () =>
      expenses.filter(
        (e) =>
          e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.vehicle?.plate.toLowerCase().includes(search.toLowerCase()) ||
          e.vehicle?.vehicleModel.toLowerCase().includes(search.toLowerCase())
      ),
    [search, expenses]
  );

  const columns = useMemo(
    () => getOperationalExpenseColumns(openEdit, setDisablingExpense),
    [openEdit]
  );

  const formFields = useMemo(
    () => getOperationalExpenseFormFields(formData, setFormData, vehicles),
    [formData, vehicles]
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

  const handleDisableConfirm = async () => {
    if (!disablingExpense) return;
    await disable(disablingExpense._id);
    setDisablingExpense(null);
  };

  // ── Render ──────────────────────────────────
  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Despesas Operacionais"
          description="Gerencie as despesas operacionais atribuídas a cada veículo da frota."
        />
        <PrimaryButton onClick={openNew}>
          <Plus size={20} /> Nova Despesa
        </PrimaryButton>
      </S.HeaderActions>

      <S.StatsRow style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
        <S.StatCard>
          <span>Total de Despesas</span>
          <strong>{stats.total}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Veículos com Despesas</span>
          <strong style={{ color: "#3b82f6" }}>{stats.uniqueVehicles}</strong>
        </S.StatCard>
      </S.StatsRow>

      <S.ContentBox>
        <S.Toolbar>
          <S.SearchInput>
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nome ou veículo..."
            />
          </S.SearchInput>
        </S.Toolbar>

        <S.TableWrapper>
          <Table
            columns={columns}
            data={filteredExpenses}
            keyExtractor={(row) => row._id}
            loading={loading}
          />
        </S.TableWrapper>
      </S.ContentBox>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={
          editingItem
            ? "Editar Despesa Operacional"
            : "Nova Despesa Operacional"
        }
        onSubmit={handleSubmit}
        submitText={editingItem ? "Salvar Alterações" : "Salvar Despesa"}
        fields={formFields}
      />

      <ConfirmDialog
        isOpen={!!disablingExpense}
        title="Desativar Despesa"
        description={`Tem certeza que deseja desativar a despesa "${disablingExpense?.name}"? Esta ação não pode ser desfeita.`}
        confirmText="Desativar"
        variant="danger"
        onCancel={() => setDisablingExpense(null)}
        onConfirm={handleDisableConfirm}
      />
    </S.Container>
  );
}
