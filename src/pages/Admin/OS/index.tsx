import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus, SlidersHorizontal, X } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { PrimaryButton } from "../../../components/Button";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { AdvancedFilter } from "../../../components/AdvancedFilter";
import { useOrdemServico } from "../../../hooks/useOrdemServico";
import { useCrud } from "../../../hooks/useCrud";
import { useDrivers } from "../../../hooks/useDrivers";
import type { Vehicle } from "../Vehicles/columns";
import type { FilterValues } from "../../../components/AdvancedFilter/types";
import { calcOSColWidths, getOSColumnRenderers, OS_COLS } from "./columns";
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { OSDetailModal } from "../../../components/OSDetailModal/index";
import { useMaintenanceItems } from "../../../hooks/useMaintenanceItems";

import {
  getOSFormFields,
  getConcludeFields,
  DEFAULT_OS_FORM,
  DEFAULT_CONCLUDE,
  type OSFormData,
  type ConcludeFormData,
} from "./formFileds";
import { buildOSFilterGroups } from "./filters";
import type { OrdemServico } from "../../../hooks/useOrdemServico";
import * as S from "./styles";
import { Toast } from "../../../utils/toast";
export function OSAdminPage() {
  const { items, loading, update, createOS, conclude, concluding, remove } =
    useOrdemServico();

  // Busca todos os veículos (sem filtro de status)
  const { items: vehicles } = useCrud<Vehicle>("/vehicles");
  const { items: maintenanceItems } = useMaintenanceItems();

  // Admins para o select de executor
  const { items: allUsers } = useDrivers();
  const admins = useMemo(
    () => allUsers.filter((u: any) => u.role === "ADMIN"),
    [allUsers]
  );

  // ── Inline edit ──────────────────────────────────
  const [editingCell, setEditingCell] = useState<{
    id: string;
    field: string;
  } | null>(null);
  const [editValue, setEditValue] = useState<any>("");

  const handleSaveEdit = async (id: string, field: string) => {
    const payload: Record<string, any> = { [field]: editValue };
    if (field === "valorPecas" || field === "valorMaoDeObra")
      payload[field] = Number(editValue);
    await update(id, payload);
    setEditingCell(null);
    setEditValue("");
  };

  // ── Modais ────────────────────────────────────────
  const [createModal, setCreateModal] = useState(false);
  const [concludeModal, setConcludeModal] = useState(false);
  const [selectedOS, setSelectedOS] = useState<OrdemServico | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterValues, setFilterValues] = useState<FilterValues>({});
  const [search, setSearch] = useState("");
  const [arquivoFile, setArquivoFile] = useState<File | null>(null);
  const [viewingOS, setViewingOS] = useState<OrdemServico | null>(null);

  // ── Forms ─────────────────────────────────────────
  const [osForm, setOsForm] = useState<OSFormData>(DEFAULT_OS_FORM);
  const [concludeForm, setConcludeForm] =
    useState<ConcludeFormData>(DEFAULT_CONCLUDE);
  const [deletingOS, setDeletingOS] = useState<OrdemServico | null>(null);

  // ── Handlers ─────────────────────────────────────
  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();

    if (!arquivoFile) {
      Toast.fire({ icon: "warning", title: "Foto ou vídeo é obrigatório!" });
      return;
    }
    await createOS({ ...osForm, arquivo: arquivoFile });
    setCreateModal(false);
    setOsForm(DEFAULT_OS_FORM);
    setArquivoFile(null);
  };

  const handleConclude = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedOS) return;
    await conclude(selectedOS._id, {
      valorPecas: Number(concludeForm.valorPecas),
      valorMaoDeObra: Number(concludeForm.valorMaoDeObra),
      observacoes: concludeForm.observacoes,
    });
    setConcludeModal(false);
    setConcludeForm(DEFAULT_CONCLUDE);
    setSelectedOS(null);
  };

  // ── Filtragem ─────────────────────────────────────
  const filterGroups = useMemo(() => buildOSFilterGroups(items), [items]);

  const filtered = useMemo(() => {
    let rows = [...items];
    const { situacao, tipo, prioridade, periodo, veiculo, executor } =
      filterValues;

    if (situacao?.length)
      rows = rows.filter((r) => situacao.includes(r.situacao));
    if (tipo?.length) rows = rows.filter((r) => tipo.includes(r.tipo));
    if (prioridade?.length)
      rows = rows.filter((r) => prioridade.includes(r.prioridade));
    if (veiculo?.length)
      rows = rows.filter((r) => veiculo.includes(r.veiculo?.plate));
    if (executor?.length)
      rows = rows.filter((r) => executor.includes(r.executor?.name ?? ""));
    if (periodo?.from)
      rows = rows.filter(
        (r) => new Date(r.dataAbertura) >= new Date(periodo.from)
      );
    if (periodo?.to)
      rows = rows.filter(
        (r) => new Date(r.dataAbertura) <= new Date(periodo.to)
      );
    if (search) {
      const s = search.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.veiculo?.plate.toLowerCase().includes(s) ||
          r.descricao.toLowerCase().includes(s) ||
          r.solicitante?.name.toLowerCase().includes(s) ||
          String(r.numeroOS).includes(s)
      );
    }
    return rows;
  }, [items, filterValues, search]);

  const stats = useMemo(
    () => ({
      total: items.length,
      aberto: items.filter((o) => o.situacao === "EM_ABERTO").length,
      processo: items.filter((o) => o.situacao === "EM_PROCESSO").length,
      concluido: items.filter((o) => o.situacao === "CONCLUIDO").length,
    }),
    [items]
  );

  const activeCount = Object.values(filterValues).filter((v) => {
    if (!v) return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return v?.from || v?.to;
    return false;
  }).length;

  const cols = useMemo(() => calcOSColWidths(OS_COLS, filtered), [filtered]);
  const columns = useMemo(
    () =>
      getOSColumnRenderers(
        cols,
        editingCell,
        editValue,
        setEditingCell,
        setEditValue,
        handleSaveEdit,
        admins,
        (os) => setViewingOS(os),
        (os) => setDeletingOS(os)
      ),
    [cols, editingCell, editValue, admins]
  );
  const formFields = useMemo(
    () =>
      getOSFormFields(osForm, setOsForm, vehicles, admins, maintenanceItems),
    [osForm, vehicles, admins, maintenanceItems]
  );

  const concludeFields = useMemo(
    () => getConcludeFields(concludeForm, setConcludeForm),
    [concludeForm]
  );

  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Ordens de Serviço"
          description="Gerencie e acompanhe todas as OS da frota."
        />
        <div style={{ display: "flex", gap: 12 }}>
          <S.FilterBtn onClick={() => setIsFilterOpen(true)}>
            <SlidersHorizontal size={18} />
            Filtros
            {activeCount > 0 && <S.Badge>{activeCount}</S.Badge>}
          </S.FilterBtn>
          <PrimaryButton onClick={() => setCreateModal(true)}>
            <Plus size={20} /> Nova OS
          </PrimaryButton>
        </div>
      </S.HeaderActions>

      {activeCount > 0 && (
        <S.ActiveBar>
          <span>{activeCount} filtro(s) ativo(s)</span>
          <button
            onClick={() => {
              setFilterValues({});
              setSearch("");
            }}
          >
            <X size={13} /> Limpar tudo
          </button>
        </S.ActiveBar>
      )}

      <S.StatsRow>
        <S.StatCard>
          <span>Total</span>
          <strong>{stats.total}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Em Aberto</span>
          <strong style={{ color: "#3b82f6" }}>{stats.aberto}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Em Processo</span>
          <strong style={{ color: "#f59e0b" }}>{stats.processo}</strong>
        </S.StatCard>
        <S.StatCard>
          <span>Concluídas</span>
          <strong style={{ color: "#10b981" }}>{stats.concluido}</strong>
        </S.StatCard>
      </S.StatsRow>

      <S.ContentBox>
        <S.Toolbar>
          <S.SearchInput>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por #OS, veículo, solicitante..."
            />
          </S.SearchInput>
        </S.Toolbar>
        <S.TableWrapper>
          <Table
            columns={columns}
            data={filtered}
            keyExtractor={(r) => r._id}
            loading={loading}
          />
        </S.TableWrapper>
      </S.ContentBox>

      {/* Modal: Criar OS */}
      <Modal
        isOpen={createModal}
        onClose={() => {
          setCreateModal(false);
          setOsForm(DEFAULT_OS_FORM);
          setArquivoFile(null);
        }}
        title="Nova Ordem de Serviço"
        onSubmit={handleCreate}
        submitText="Abrir OS"
        cancelText="Cancelar"
        fields={[
          ...formFields,
          {
            name: "arquivo",
            label: "Foto ou Vídeo",
            type: "file",
            value: arquivoFile,
            accept: "image/*,video/*",
            required: true, // 👈
            onChange: (f: File | null) => setArquivoFile(f),
          },
        ]}
      />

      {/* Modal: Concluir OS */}
      <Modal
        isOpen={concludeModal}
        onClose={() => {
          setConcludeModal(false);
          setSelectedOS(null);
        }}
        title={`Concluir OS #${selectedOS?.numeroOS}`}
        onSubmit={handleConclude}
        submitText={concluding ? "Concluindo..." : "Concluir OS"}
        cancelText="Cancelar"
        fields={concludeFields}
      />
      <ConfirmDialog
        isOpen={!!deletingOS}
        title="Remover OS"
        description={`Tem certeza que deseja remover a OS #${deletingOS?.numeroOS}? O veículo voltará a ficar disponível.`}
        confirmText="Remover"
        variant="danger"
        onCancel={() => setDeletingOS(null)}
        onConfirm={async () => {
          if (!deletingOS) return;
          await remove(deletingOS._id);
          setDeletingOS(null);
        }}
      />
      <OSDetailModal
        isOpen={!!viewingOS}
        onClose={() => setViewingOS(null)}
        os={viewingOS}
      />
      {/* Filtros */}
      <AdvancedFilter
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        groups={filterGroups}
        values={filterValues}
        onChange={setFilterValues}
        onClear={() => {
          setFilterValues({});
          setSearch("");
        }}
        searchPlaceholder="Buscar OS..."
        searchValue={search}
        onSearchChange={setSearch}
      />
    </S.Container>
  );
}
