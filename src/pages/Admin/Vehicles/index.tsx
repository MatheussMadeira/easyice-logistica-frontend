import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { PrimaryButton } from "../../../components/Button";
import { useVehicles } from "../../../hooks/useVehicles";
import { useFormModal } from "../../../hooks/useFormModal";
import { getVehicleColumns, type Vehicle } from "./columns";
import { getVehicleFormFields, type VehicleFormData } from "./formFields";
import * as S from "../../../styles/pageLayout";

const DEFAULT_DATA: VehicleFormData = {
  plate: "",
  vehicleModel: "",
  currentKm: "",
  nextMaintenanceKm: "",
  maintenanceIntervalKm: "",
  concludeMaintenance: "false",
  maintenanceOverride: "false",
  hasHorimetro: "false",
  currentHorimetro: "0",
  nextMaintenanceHorimetro: "0",
  concludeMaintenanceHorimetro: "false",
  horimetroInterval: "0",
};

export function VehiclesPage() {
  const { items: vehicles, loading, create, update, disable } = useVehicles();
  const [disablingVehicle, setDisablingVehicle] = useState<Vehicle | null>(
    null
  );
  const [search, setSearch] = useState("");

  const {
    isModalOpen,
    editingItem,
    formData,
    setFormData,
    openNew,
    openEdit,
    closeModal,
  } = useFormModal<Vehicle, VehicleFormData>(DEFAULT_DATA, (v) => ({
    plate: v.plate,
    vehicleModel: v.vehicleModel,
    currentKm: v.currentKm?.toString() ?? "0",
    nextMaintenanceKm: v.nextMaintenanceKm?.toString() ?? "0",
    maintenanceIntervalKm: v.maintenanceIntervalKm?.toString() ?? "0",
    concludeMaintenance: "false",
    maintenanceOverride: v.maintenanceOverride ? "true" : "false",
    hasHorimetro: v.hasHorimetro ? "true" : "false",
    currentHorimetro: v.currentHorimetro?.toString() ?? "0",
    nextMaintenanceHorimetro: v.nextMaintenanceHorimetro?.toString() ?? "0",
    concludeMaintenanceHorimetro: "false",
    horimetroInterval: "0",
  }));

  // ── Derivações ──────────────────────────────
  const stats = useMemo(
    () => ({
      total: vehicles.length,
      available: vehicles.filter((v) => v.status === "DISPONIVEL").length,
      onTrip: vehicles.filter((v) => v.status === "EM_ROTA").length,
      maintenance: vehicles.filter((v) => v.status === "MANUTENCAO").length,
    }),
    [vehicles]
  );

  const filteredVehicles = useMemo(
    () =>
      vehicles.filter(
        (v) =>
          v.plate.toLowerCase().includes(search.toLowerCase()) ||
          v.vehicleModel.toLowerCase().includes(search.toLowerCase())
      ),
    [search, vehicles]
  );

  const columns = useMemo(
    () => getVehicleColumns(openEdit, setDisablingVehicle),
    [openEdit]
  );

  const formFields = useMemo(
    () => getVehicleFormFields(formData, setFormData, editingItem),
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

  const handleDisableConfirm = async () => {
    if (!disablingVehicle) return;
    await disable(disablingVehicle._id);
    setDisablingVehicle(null);
  };

  // ── Render ──────────────────────────────────
  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Gestão de Frota"
          description="Cadastre veículos, acompanhe a quilometragem e as manutenções."
        />
        <PrimaryButton onClick={openNew}>
          <Plus size={20} /> Novo Veículo
        </PrimaryButton>
      </S.HeaderActions>

      <S.StatsRow>
        <S.StatCard>
          <span>Total</span>
          <strong>{stats.total}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Disponíveis</span>
          <strong style={{ color: "#10b981" }}>{stats.available}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Em Viagem</span>
          <strong style={{ color: "#3b82f6" }}>{stats.onTrip}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Em Manutenção</span>
          <strong style={{ color: "#f59e0b" }}>{stats.maintenance}</strong>
        </S.StatCard>
      </S.StatsRow>

      <S.ContentBox>
        <S.Toolbar>
          <S.SearchInput>
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar veículo por placa ou modelo..."
            />
          </S.SearchInput>
        </S.Toolbar>

        <S.TableWrapper>
          <Table
            columns={columns}
            data={filteredVehicles}
            keyExtractor={(row) => row._id}
            loading={loading}
          />
        </S.TableWrapper>
      </S.ContentBox>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? "Editar Veículo" : "Cadastrar Novo Veículo"}
        onSubmit={handleSubmit}
        submitText={editingItem ? "Salvar Alterações" : "Salvar Veículo"}
        fields={formFields}
      />

      <ConfirmDialog
        isOpen={!!disablingVehicle}
        title="Desativar Veículo"
        description={`Tem certeza que deseja desativar o veículo ${disablingVehicle?.plate}? Esta ação não pode ser desfeita.`}
        confirmText="Desativar"
        variant="danger"
        onCancel={() => setDisablingVehicle(null)}
        onConfirm={handleDisableConfirm}
      />
    </S.Container>
  );
}
