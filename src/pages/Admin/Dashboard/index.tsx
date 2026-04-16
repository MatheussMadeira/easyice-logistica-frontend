import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import { PageHeader } from "../../../components/PageHeader";
import { KPICard } from "../../../components/KPICard";
import { Modal } from "../../../components/Modal";
import { PrimaryButton } from "../../../components/Button";
import {
  Users,
  Truck,
  TrendingUp,
  AlertTriangle,
  Wrench,
  ClipboardList,
} from "lucide-react";
import {
  CHART_TOOLTIP_STYLE,
  CHART_AXIS_STYLE,
} from "../../../constants/chartTheme";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Toast } from "../../../utils/toast";
import * as S from "./styles";
import { useAuth } from "../../../contexts/AuthContext";
import { renderCurrency } from "../../../utils/columnRenderers";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useOrdemServico } from "../../../hooks/useOrdemServico";
import { useCrud } from "../../../hooks/useCrud";
import { useDrivers } from "../../../hooks/useDrivers";
import { situacaoBadge, tipoBadge } from "../OS/columns";
import type { Vehicle } from "../Vehicles/columns";
import { useMaintenanceItems } from "../../../hooks/useMaintenanceItems";
import {
  getOSFormFields,
  getOSUpdateFields,
  DEFAULT_OS_FORM,
  DEFAULT_OS_UPDATE,
  type OSFormData,
  type OSUpdateFormData,
} from "../OS/formFileds";

export function AdminDashboard() {
  const { user } = useAuth();
  const { stats, loading } = useNotifications();
  const navigate = useNavigate();
  const { items: vehicles } = useCrud<Vehicle>("/vehicles");
  const { items: maintenanceItems } = useMaintenanceItems();
  const {
    items: osItems,
    createOS,
    update: updateOS,
    conclude,
  } = useOrdemServico();
  const { items: allUsers } = useDrivers();
  const admins = useMemo(
    () => allUsers.filter((u: any) => u.role === "ADMIN"),
    [allUsers]
  );
  const myOS = useMemo(() => {
    const userId = (user as any)?._id ?? (user as any)?.id ?? "";

    if (!userId) return [];

    return osItems.filter(
      (os) =>
        os.executor &&
        String(os.executor._id) === String(userId) &&
        os.situacao !== "CONCLUIDO"
    );
  }, [osItems, user]);
  // ── OS Modal ─────────────────────────────────────
  const [osModal, setOsModal] = useState(false);
  const [osForm, setOsForm] = useState<OSFormData>(DEFAULT_OS_FORM);
  const [arquivoFile, setArquivoFile] = useState<File | null>(null);
  const [updateModal, setUpdateModal] = useState(false);
  const [selectedOS, setSelectedOS] = useState<any>(null);
  const [updateForm, setUpdateForm] =
    useState<OSUpdateFormData>(DEFAULT_OS_UPDATE);

  const handleCreateOS = async (e: FormEvent) => {
    e.preventDefault();
    if (!arquivoFile) {
      Toast.fire({ icon: "warning", title: "Foto ou vídeo é obrigatório!" });
      return;
    }
    await createOS({ ...osForm, arquivo: arquivoFile });
    setOsModal(false);
    setOsForm(DEFAULT_OS_FORM);
    setArquivoFile(null);
  };
  const handleUpdateOS = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedOS) return;

    if (updateForm.situacao === "CONCLUIDO") {
      await conclude(selectedOS._id, {
        valorPecas: Number(updateForm.valorPecas ?? 0),
        valorMaoDeObra: Number(updateForm.valorMaoDeObra ?? 0),
        observacoes: updateForm.relatorioFinal,
        pecasUtilizadas: updateForm.pecasUtilizadas,
        dataFechamento: updateForm.dataFechamento,
      });
    } else {
      await updateOS(selectedOS._id, {
        situacao: updateForm.situacao,
        dataPrevista: updateForm.dataPrevista,
        observacoes: updateForm.observacoes,
      });
    }

    setUpdateModal(false);
    setSelectedOS(null);
  };

  const osFormFields = useMemo(
    () =>
      getOSFormFields(osForm, setOsForm, vehicles, admins, maintenanceItems),
    [osForm, vehicles, admins, maintenanceItems]
  );
  const updateFields = useMemo(
    () =>
      getOSUpdateFields(
        updateForm,
        setUpdateForm,
        selectedOS?.situacao ?? "EM_ABERTO"
      ),
    [updateForm, selectedOS?.situacao]
  );

  const showMaintenanceAlert =
    user?.notificationPreferences?.maintenanceAlert &&
    (stats?.maintenanceAlerts.length ?? 0) > 0;

  return (
    <S.Container>
      <S.DashboardHeader>
        <PageHeader
          title="Visão Geral"
          description="Acompanhe os indicadores da sua frota em tempo real."
        />
        <PrimaryButton onClick={() => setOsModal(true)}>
          <ClipboardList size={18} /> Nova OS
        </PrimaryButton>
      </S.DashboardHeader>

      {/* ── Alertas ── */}
      {showMaintenanceAlert && (
        <S.AlertBanner>
          <div className="icon">
            <AlertTriangle size={24} />
          </div>
          <div className="content">
            <strong>Atenção Requerida: </strong>
            <span>
              {stats!.maintenanceAlerts.length} veículo(s) se aproximam da
              revisão preventiva (
              {stats!.maintenanceAlerts.map((a) => a.plate).join(", ")}).
            </span>
          </div>
          <button onClick={() => navigate("/admin/vehicles")}>
            Ver Detalhes
          </button>
        </S.AlertBanner>
      )}

      {(stats?.cnhAlerts.length ?? 0) > 0 && (
        <S.AlertBanner
          style={{
            background: "rgba(239,68,68,0.08)",
            borderColor: "rgba(239,68,68,0.2)",
          }}
        >
          <div className="icon" style={{ color: "#ef4444" }}>
            <AlertTriangle size={24} />
          </div>
          <div className="content">
            <strong style={{ color: "#ef4444" }}>CNH Vencendo:</strong>
            <span>
              {stats!.cnhAlerts.map((a) => (
                <span key={a.name} style={{ marginRight: 12 }}>
                  {a.name} —{" "}
                  {a.daysLeft <= 0 ? "⚠️ Vencida" : `⏳ ${a.daysLeft} dias`}
                </span>
              ))}
            </span>
          </div>
          <button
            style={{ background: "#ef4444" }}
            onClick={() => navigate("/admin/drivers")}
          >
            Ver Motoristas
          </button>
        </S.AlertBanner>
      )}

      {/* ── KPIs ── */}
      <S.GridKPIs>
        <KPICard
          title="Motoristas em Rota"
          value={
            loading
              ? "..."
              : `${stats?.kpis.driversOnTrip} / ${stats?.kpis.totalDrivers}`
          }
          icon={Users}
          iconColor="blue"
          trendText="Diários em aberto"
          trendType="neutral"
        />
        <KPICard
          title="Veículos Disponíveis"
          value={loading ? "..." : String(stats?.kpis.availableVehicles ?? 0)}
          icon={Truck}
          iconColor="green"
          trendText="Prontos para operação"
          trendType="neutral"
        />
        <KPICard
          title="Em Manutenção"
          value={
            loading ? "..." : String(stats?.kpis.vehiclesInMaintenance ?? 0)
          }
          icon={Wrench}
          iconColor="orange"
          trendText={
            stats?.kpis.vehiclesInMaintenance ? "Verificar status" : "Frota OK"
          }
          trendType={stats?.kpis.vehiclesInMaintenance ? "negative" : "neutral"}
        />
        <KPICard
          title="Custo Operacional (Mês)"
          value={
            loading
              ? "..."
              : renderCurrency(stats?.kpis.monthlyOperationalCost ?? 0)
          }
          icon={TrendingUp}
          iconColor="purple"
          trendText="Diários fechados no mês"
          trendType="neutral"
        />
      </S.GridKPIs>
      {myOS.length > 0 && (
        <S.OSSection>
          <S.OSSectionTitle>
            🔧 Minhas OS Pendentes ({myOS.length})
          </S.OSSectionTitle>
          <S.OSList>
            {myOS.map((os) => (
              <S.OSCard
                key={os._id}
                onClick={() => {
                  setSelectedOS(os);
                  setUpdateForm({
                    situacao: os.situacao,
                    dataPrevista: os.dataPrevista?.slice(0, 10) ?? "",
                    observacoes: os.observacoes ?? "",
                    relatorioFinal: "",
                    valorPecas: "0",
                    valorMaoDeObra: "0",
                  });
                  setUpdateModal(true);
                }}
              >
                <div className="os-left">
                  <span className="os-number">#{os.numeroOS}</span>
                  {tipoBadge(os.tipo)}
                </div>
                <div className="os-center">
                  <strong>
                    {os.veiculo?.plate} — {os.veiculo?.vehicleModel}
                  </strong>
                  <span>{os.descricao}</span>
                </div>
                <div className="os-right">{situacaoBadge(os.situacao)}</div>
              </S.OSCard>
            ))}
          </S.OSList>
        </S.OSSection>
      )}
      {/* ── Charts ── */}
      <S.GridCharts>
        <S.ChartCard>
          <S.ChartHeader>
            <h3>Evolução de Custos</h3>
            <span>Últimos 7 dias</span>
          </S.ChartHeader>
          <S.ChartArea>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats?.costEvolution ?? []}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#27272a"
                  vertical={false}
                />
                <XAxis dataKey="dia" {...CHART_AXIS_STYLE} />
                <YAxis
                  {...CHART_AXIS_STYLE}
                  tickFormatter={(val) => `R$${val}`}
                />
                <Tooltip
                  {...CHART_TOOLTIP_STYLE}
                  itemStyle={{ color: "#3b82f6" }}
                />
                <Line
                  type="monotone"
                  dataKey="custo"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#3b82f6",
                    strokeWidth: 2,
                    stroke: "#18181b",
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </S.ChartArea>
        </S.ChartCard>

        <S.ChartCard>
          <S.ChartHeader>
            <h3>Despesas por Categoria</h3>
            <span>Mês atual</span>
          </S.ChartHeader>
          <S.ChartArea>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats?.expensesByCategory ?? []}
                layout="vertical"
                margin={{ left: 40 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#27272a"
                  horizontal={false}
                />
                <XAxis type="number" {...CHART_AXIS_STYLE} />
                <YAxis
                  dataKey="categoria"
                  type="category"
                  {...CHART_AXIS_STYLE}
                  stroke="#fafafa"
                />
                <Tooltip
                  {...CHART_TOOLTIP_STYLE}
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                />
                <Bar
                  dataKey="valor"
                  fill="#8b5cf6"
                  radius={[0, 4, 4, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </S.ChartArea>
        </S.ChartCard>
      </S.GridCharts>

      {/* Modal: Criar OS */}
      <Modal
        isOpen={osModal}
        onClose={() => {
          setOsModal(false);
          setOsForm(DEFAULT_OS_FORM);
          setArquivoFile(null);
        }}
        title="Nova Ordem de Serviço"
        onSubmit={handleCreateOS}
        submitText="Abrir OS"
        cancelText="Cancelar"
        fields={[
          ...osFormFields,
          {
            name: "arquivo",
            label: "Foto ou Vídeo",
            type: "file",
            value: arquivoFile,
            required: true,
            accept: "image/*,video/*",
            onChange: (f: File | null) => setArquivoFile(f),
          },
        ]}
      />

      <Modal
        isOpen={updateModal}
        onClose={() => {
          setUpdateModal(false);
          setSelectedOS(null);
        }}
        title={`OS #${selectedOS?.numeroOS} — ${selectedOS?.veiculo?.plate}`}
        onSubmit={handleUpdateOS}
        submitText="Salvar"
        cancelText="Cancelar"
        fields={updateFields}
      />
    </S.Container>
  );
}
