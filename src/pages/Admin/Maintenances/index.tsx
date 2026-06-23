import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { PrimaryButton } from "../../../components/Button";
import { useMaintenanceRecords } from "../../../hooks/useMaintenanceRecords";
import { useMaintenanceItems } from "../../../hooks/useMaintenanceItems";
import { useVehicles } from "../../../hooks/useVehicles";
import { useFormModal } from "../../../hooks/useFormModal";
import {
  getRecordColumns,
  getCatalogColumns,
  type MaintenanceItem,
} from "./columns";
import { getCatalogFormFields, type CatalogFormData } from "./formFields";
import * as S from "./styles";
import * as Layout from "../../../styles/pageLayout";

const DEFAULT_CATALOG: CatalogFormData = {
  description: "",
  vehicleId: "",
  periodicityKm: "",
  periodicityDays: "",
  periodicityHorimetro: "",
  tipoPeriodicidade: "KM",
};
export function MaintenancesPage() {
  const [activeTab, setActiveTab] = useState<"records" | "catalog">("records");
  const [search, setSearch] = useState("");
  const [togglingItem, setTogglingItem] = useState<MaintenanceItem | null>(
    null
  );

  const { records, loading: loadingRecords } = useMaintenanceRecords();
  const {
    items: catalogItems,
    loading: loadingCatalog,
    create,
    update,
    toggleItem,
  } = useMaintenanceItems();
  const { items: vehicles } = useVehicles();
  const {
    isModalOpen,
    editingItem,
    formData,
    setFormData,
    openNew,
    openEdit,
    closeModal,
  } = useFormModal<MaintenanceItem, CatalogFormData>(
    DEFAULT_CATALOG,
    (item) => ({
      description: item.description,
      vehicleId: item.vehicleId?._id ?? "",
      tipoPeriodicidade:
        item.periodicityHorimetro > 0
          ? "HORIMETRO"
          : item.periodicityDays > 0
          ? "DIAS"
          : "KM",
      periodicityKm: item.periodicityKm?.toString() ?? "",
      periodicityDays: item.periodicityDays?.toString() ?? "",
      periodicityHorimetro: item.periodicityHorimetro?.toString() ?? "",
    })
  );

  // ── Derivações ──────────────────────────────
  const stats = useMemo(
    () => ({
      totalRecords: records.length,
      totalCost: records.reduce((acc, r) => acc + r.totalCost, 0),
      preventive: records.filter((r) => r.maintenanceType === "PREVENTIVA")
        .length,
      activeCatalog: catalogItems.filter((i) => i.active).length,
    }),
    [records, catalogItems]
  );

  const filteredRecords = useMemo(
    () =>
      records.filter(
        (r) =>
          r.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
          r.driverName.toLowerCase().includes(search.toLowerCase()) ||
          r.itemName.toLowerCase().includes(search.toLowerCase())
      ),
    [search, records]
  );

  const filteredCatalog = useMemo(
    () =>
      catalogItems.filter((i) =>
        i.description.toLowerCase().includes(search.toLowerCase())
      ),
    [search, catalogItems]
  );

  const recordColumns = useMemo(() => getRecordColumns(), []);
  const catalogColumns = useMemo(
    () => getCatalogColumns(openEdit, setTogglingItem),
    [openEdit]
  );
  const formFields = useMemo(
    () => getCatalogFormFields(formData, setFormData, vehicles),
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

  const handleToggleConfirm = async () => {
    if (!togglingItem) return;
    await toggleItem(togglingItem._id);
    setTogglingItem(null);
  };

  // ── Render ──────────────────────────────────
  return (
    <Layout.Container>
      <Layout.HeaderActions>
        <PageHeader
          title="Manutenções"
          description="Acompanhe os registros e gerencie o catálogo de itens preventivos."
        />
        {activeTab === "catalog" && (
          <PrimaryButton onClick={openNew}>
            <Plus size={20} /> Novo Item
          </PrimaryButton>
        )}
      </Layout.HeaderActions>

      <Layout.StatsRow>
        <Layout.StatCard>
          <span>Total Registros</span>
          <strong>{stats.totalRecords}</strong>
        </Layout.StatCard>
        <Layout.StatCard>
          <span>Custo Total</span>
          <strong style={{ color: "#ef4444" }}>
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(stats.totalCost)}
          </strong>
        </Layout.StatCard>
        <Layout.StatCard>
          <span>Preventivas</span>
          <strong style={{ color: "#3b82f6" }}>{stats.preventive}</strong>
        </Layout.StatCard>
        <Layout.StatCard>
          <span>Catálogo Ativo</span>
          <strong style={{ color: "#10b981" }}>
            {stats.activeCatalog} itens
          </strong>
        </Layout.StatCard>
      </Layout.StatsRow>

      {/* ── Tabs ── */}
      <S.Tabs>
        <S.Tab
          $active={activeTab === "records"}
          onClick={() => setActiveTab("records")}
        >
          Registros
        </S.Tab>
        <S.Tab
          $active={activeTab === "catalog"}
          onClick={() => setActiveTab("catalog")}
        >
          Catálogo Preventivo
        </S.Tab>
      </S.Tabs>

      <Layout.ContentBox>
        <Layout.Toolbar>
          <Layout.SearchInput>
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              placeholder={
                activeTab === "records"
                  ? "Buscar por placa, motorista ou item..."
                  : "Buscar item do catálogo..."
              }
            />
          </Layout.SearchInput>
        </Layout.Toolbar>

        <Layout.TableWrapper>
          {activeTab === "records" ? (
            <S.TabContent key="records">
              {" "}
              <Table
                columns={recordColumns}
                data={filteredRecords}
                keyExtractor={(row) => row._id}
                loading={loadingRecords}
              />
            </S.TabContent>
          ) : (
            <S.TabContent key="catalog">
              {" "}
              <Table
                columns={catalogColumns}
                data={filteredCatalog}
                keyExtractor={(row) => row._id}
                loading={loadingCatalog}
              />
            </S.TabContent>
          )}
        </Layout.TableWrapper>
      </Layout.ContentBox>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? "Editar Item" : "Novo Item do Catálogo"}
        onSubmit={handleSubmit}
        submitText={editingItem ? "Salvar Alterações" : "Salvar Item"}
        fields={formFields}
      />

      <ConfirmDialog
        isOpen={!!togglingItem}
        title={togglingItem?.active ? "Desativar Item" : "Ativar Item"}
        description={`Deseja ${
          togglingItem?.active ? "desativar" : "ativar"
        } o item "${togglingItem?.description}"?`}
        confirmText={togglingItem?.active ? "Desativar" : "Ativar"}
        variant={togglingItem?.active ? "danger" : "warning"}
        onCancel={() => setTogglingItem(null)}
        onConfirm={handleToggleConfirm}
      />
    </Layout.Container>
  );
}
