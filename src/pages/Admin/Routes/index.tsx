import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { PrimaryButton } from "../../../components/Button";
import { useAdminRoutes } from "../../../hooks/useAdminRoutes";
import { useFormModal } from "../../../hooks/useFormModal";
import { getRouteColumns, type Route } from "./columns";
import { getRouteFormFields, type RouteFormData } from "./formFields";
import * as S from "../../../styles/pageLayout";

const DEFAULT_DATA: RouteFormData = { name: "" };

export function RoutesPage() {
  const {
    items: routes,
    loading,
    create,
    update,
    toggleRoute,
  } = useAdminRoutes();
  const [togglingRoute, setTogglingRoute] = useState<Route | null>(null);
  const [search, setSearch] = useState("");

  const {
    isModalOpen,
    editingItem,
    formData,
    setFormData,
    openNew,
    openEdit,
    closeModal,
  } = useFormModal<Route, RouteFormData>(DEFAULT_DATA, (r) => ({
    name: r.name,
  }));

  const stats = useMemo(
    () => ({
      total: routes.length,
      active: routes.filter((r) => r.active).length,
      inactive: routes.filter((r) => !r.active).length,
    }),
    [routes]
  );

  const filtered = useMemo(
    () =>
      routes.filter((r) => r.name.toLowerCase().includes(search.toLowerCase())),
    [search, routes]
  );

  const columns = useMemo(
    () => getRouteColumns(openEdit, setTogglingRoute),
    [openEdit]
  );

  const formFields = useMemo(
    () => getRouteFormFields(formData, setFormData),
    [formData]
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      await update(editingItem._id, formData);
    } else {
      await create(formData);
    }
    closeModal();
  };

  const handleToggleConfirm = async () => {
    if (!togglingRoute) return;
    await toggleRoute(togglingRoute._id);
    setTogglingRoute(null);
  };

  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Gestão de Rotas"
          description="Cadastre e gerencie as rotas disponíveis para os motoristas."
        />
        <PrimaryButton onClick={openNew}>
          <Plus size={20} /> Nova Rota
        </PrimaryButton>
      </S.HeaderActions>

      <S.StatsRow>
        <S.StatCard>
          <span>Total</span>
          <strong>{stats.total}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Ativas</span>
          <strong style={{ color: "#10b981" }}>{stats.active}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Inativas</span>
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
              placeholder="Buscar rota..."
            />
          </S.SearchInput>
        </S.Toolbar>

        <S.TableWrapper>
          <Table
            columns={columns}
            data={filtered}
            keyExtractor={(row) => row._id}
            loading={loading}
          />
        </S.TableWrapper>
      </S.ContentBox>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? "Editar Rota" : "Nova Rota"}
        onSubmit={handleSubmit}
        submitText={editingItem ? "Salvar Alterações" : "Salvar Rota"}
        cancelText="Cancelar"
        fields={formFields}
      />

      <ConfirmDialog
        isOpen={!!togglingRoute}
        title={togglingRoute?.active ? "Desativar Rota" : "Ativar Rota"}
        description={`Deseja ${
          togglingRoute?.active ? "desativar" : "ativar"
        } a rota "${togglingRoute?.name}"?`}
        confirmText={togglingRoute?.active ? "Desativar" : "Ativar"}
        variant={togglingRoute?.active ? "danger" : "warning"}
        onCancel={() => setTogglingRoute(null)}
        onConfirm={handleToggleConfirm}
      />
    </S.Container>
  );
}
