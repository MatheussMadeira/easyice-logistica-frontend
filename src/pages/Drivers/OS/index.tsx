import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { PrimaryButton } from "../../../components/Button";
import { Table } from "../../../components/Table";
import { Modal } from "../../../components/Modal";
import { useOrdemServico } from "../../../hooks/useOrdemServico";
import { useCrud } from "../../../hooks/useCrud";
import type { Vehicle } from "../../Admin/Vehicles/columns";
import { useMaintenanceItems } from "../../../hooks/useMaintenanceItems";
import { getOSFormFieldsDriver } from "./formFields";
import {
  tipoBadge,
  prioridadeBadge,
  situacaoBadge,
} from "../../Admin/OS/columns";
import { DEFAULT_OS_FORM, type OSFormData } from "../../Admin/OS/formFileds";
import type { Column } from "../../../components/Table";
import type { OrdemServico } from "../../../hooks/useOrdemServico";
import * as S from "../../../styles/pageLayout";
import { Toast } from "../../../utils/toast";

const driverColumns: Column<OrdemServico>[] = [
  {
    key: "numeroOS",
    label: "#",
    render: (r) => <strong style={{ color: "#a1a1aa" }}>#{r.numeroOS}</strong>,
  },
  { key: "tipo", label: "Tipo", render: (r) => tipoBadge(r.tipo) },
  {
    key: "veiculo",
    label: "Veículo",
    render: (r) => `${r.veiculo?.plate} — ${r.veiculo?.vehicleModel}`,
  },
  {
    key: "prioridade",
    label: "Prioridade",
    render: (r) => prioridadeBadge(r.prioridade),
  },
  {
    key: "situacao",
    label: "Situação",
    render: (r) => situacaoBadge(r.situacao),
  },
  {
    key: "executor",
    label: "Executor",
    render: (r) =>
      r.executor?.name ?? (
        <span style={{ color: "#52525b" }}>Não atribuído</span>
      ),
  },
  {
    key: "dataAbertura",
    label: "Abertura",
    render: (r) => new Date(r.dataAbertura).toLocaleDateString("pt-BR"),
  },
  {
    key: "dataPrevista",
    label: "Previsão",
    render: (r) =>
      r.dataPrevista
        ? new Date(r.dataPrevista).toLocaleDateString("pt-BR")
        : "—",
  },
];

export function OSDriverPage() {
  const { items, loading, createOS } = useOrdemServico();
  const { items: vehicles } = useCrud<Vehicle>("/vehicles");
  const { items: maintenanceItems } = useMaintenanceItems();
  const [createModal, setCreateModal] = useState(false);
  const [osForm, setOsForm] = useState<OSFormData>(DEFAULT_OS_FORM);
  const [arquivoFile, setArquivoFile] = useState<File | null>(null);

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

  const stats = useMemo(
    () => ({
      total: items.length,
      aberto: items.filter((o) => o.situacao === "EM_ABERTO").length,
      processo: items.filter((o) => o.situacao === "EM_PROCESSO").length,
      concluido: items.filter((o) => o.situacao === "CONCLUIDO").length,
    }),
    [items]
  );

  const formFields = useMemo(
    () => getOSFormFieldsDriver(osForm, setOsForm, vehicles, maintenanceItems),
    [osForm, vehicles, maintenanceItems]
  );

  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Minhas OS"
          description="Acompanhe e abra ordens de serviço para os veículos da frota."
        />
        <PrimaryButton onClick={() => setCreateModal(true)}>
          <Plus size={20} /> Nova OS
        </PrimaryButton>
      </S.HeaderActions>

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
        <S.TableWrapper>
          <Table
            columns={driverColumns}
            data={items}
            keyExtractor={(r) => r._id}
            loading={loading}
          />
        </S.TableWrapper>
      </S.ContentBox>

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
    </S.Container>
  );
}
