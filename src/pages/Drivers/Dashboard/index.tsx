import { useState, useMemo } from "react";
import type { FormEvent } from "react";
import {
  Truck,
  MapPin,
  Plus,
  CheckCircle,
  Trash2,
  ClipboardList,
} from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { PrimaryButton } from "../../../components/Button";
import { Modal } from "../../../components/Modal";
import { ConfirmDialog } from "../../../components/ConfirmDialog";

// ── Hooks diário ──────────────────────────────────
import { useDiary } from "../../../hooks/useDiary";
import { useRoutes } from "../../../hooks/useRoutes";
import { useAvailableVehicles } from "../../../hooks/useAvailableVehicles";

// ── Hooks OS ──────────────────────────────────────
import { useOrdemServico } from "../../../hooks/useOrdemServico";
import { useExecutors } from "../../../hooks/useExecutores";
import { useMaintenanceItems } from "../../../hooks/useMaintenanceItems";
import { useCrud } from "../../../hooks/useCrud";

// ── Utils ─────────────────────────────────────────
import { renderCurrency, renderKm } from "../../../utils/columnRenderers";
import { Toast } from "../../../utils/toast";
import { api } from "../../../services/api";

// ── Types e components OS ─────────────────────────
import { situacaoBadge, tipoBadge } from "../../Admin/OS/columns";
import type { Vehicle } from "../../Admin/Vehicles/columns";
import {
  DEFAULT_OS_FORM,
  type OSFormData,
  getOSFormFields,
} from "../../Admin/OS/formFileds";

// ── Formulário de despesas do diário ─────────────
import {
  EXPENSE_TYPES,
  getExpenseConfig,
  getExpenseLabel,
  getExpenseSub,
  getExpenseAmount,
  getExpenseFields,
} from "./formFields";

import * as S from "./styles";

export function DriverDashboard() {
  // ── Hooks diário ─────────────────────────────────
  const {
    activeDiary,
    expenses,
    loading,
    submitting,
    openDiary,
    addExpense,
    closeDiary,
    cancelDiary,
    removeExpense,
  } = useDiary();

  const { vehicles } = useAvailableVehicles();
  const { routes } = useRoutes();

  // ── Hooks OS ─────────────────────────────────────
  const { items: allVehicles } = useCrud<Vehicle>("/vehicles");
  const { executors } = useExecutors();
  const { items: maintenanceItems } = useMaintenanceItems();
  const { items: myOSItems, createOS } = useOrdemServico();

  const myOS = useMemo(
    () => myOSItems.filter((os) => os.situacao !== "CONCLUIDO"),
    [myOSItems]
  );

  // ── Estados diário ────────────────────────────────
  const [openDiaryModal, setOpenDiaryModal] = useState(false);
  const [addExpenseModal, setAddExpenseModal] = useState(false);
  const [closeModal, setCloseModal] = useState(false);
  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [horimetroEnd, setHorimetroEnd] = useState("");

  const [diaryForm, setDiaryForm] = useState({
    vehicleId: "",
    routeId: "",
    kmStart: "",
  });
  const [expenseType, setExpenseType] = useState<string>("COMBUSTIVEL");
  const [expenseForm, setExpenseForm] = useState<Record<string, string>>({});
  const [kmEnd, setKmEnd] = useState("");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  // ── Estados OS ────────────────────────────────────
  const [osModal, setOsModal] = useState(false);
  const [osForm, setOsForm] = useState<OSFormData>(DEFAULT_OS_FORM);
  const [arquivoFile, setArquivoFile] = useState<File | null>(null);

  // ── Computed ──────────────────────────────────────
  const totalExpenses = useMemo(
    () => expenses.reduce((acc, e) => acc + getExpenseAmount(e), 0),
    [expenses]
  );

  const osFormFields = useMemo(
    () =>
      getOSFormFields(
        osForm,
        setOsForm,
        allVehicles,
        executors,
        maintenanceItems
      ),
    [osForm, allVehicles, executors, maintenanceItems]
  );

  // ── Handlers diário ───────────────────────────────
  const uploadReceipt = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/storage/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.url;
  };
  const veiculoTemHorimetro = activeDiary?.vehicleId?.hasHorimetro ?? false;

  const handleOpenDiary = async (e: FormEvent) => {
    e.preventDefault();
    await openDiary({
      vehicleId: diaryForm.vehicleId,
      routeId: diaryForm.routeId,
      kmStart: Number(diaryForm.kmStart),
      date: new Date().toISOString(),
    });
    setOpenDiaryModal(false);
    setDiaryForm({ vehicleId: "", routeId: "", kmStart: "" });
  };

  const handleAddExpense = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeDiary) return;
    if (!receiptFile) {
      Toast.fire({
        icon: "warning",
        title: "A foto da nota fiscal é obrigatória!",
      });
      return;
    }
    try {
      const receiptImageUrl = await uploadReceipt(receiptFile);
      const payload: Record<string, any> = {
        type: expenseType,
        date: new Date().toISOString(),
        receiptImageUrl,
        ...expenseForm,
      };
      if (expenseType === "COMBUSTIVEL") {
        payload.amount =
          Number(expenseForm.liters) * Number(expenseForm.value) || 0;
        payload.liters = Number(expenseForm.liters);
        payload.value = Number(expenseForm.value);
        payload.km = Number(expenseForm.km);
      }
      if (expenseType === "DESPESA_GENERICA")
        payload.amount = Number(expenseForm.amount);

      await addExpense(activeDiary._id, payload);
      setAddExpenseModal(false);
      setExpenseForm({});
      setReceiptFile(null);
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao registrar despesa." });
    }
  };

  const handleCloseDiary = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeDiary) return;

    if (veiculoTemHorimetro && !horimetroEnd) {
      Toast.fire({ icon: "warning", title: "Informe o horímetro final!" });
      return;
    }

    await closeDiary(
      activeDiary._id,
      Number(kmEnd),
      undefined,
      veiculoTemHorimetro ? Number(horimetroEnd) : undefined
    );
    setCloseModal(false);
    setKmEnd("");
    setHorimetroEnd("");
  };

  // ── Handler OS ────────────────────────────────────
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

  // ── Render loading ─────────────────────────────────
  if (loading) {
    return (
      <S.Container>
        <PageHeader
          title="Meu Diário"
          description="Gerencie sua viagem atual."
        />
        <S.EmptyState>
          <p>Carregando...</p>
        </S.EmptyState>
      </S.Container>
    );
  }

  return (
    <S.Container>
      <PageHeader title="Meu Diário" description="Gerencie sua viagem atual." />

      {/* ── SEM diário ativo ── */}
      {!activeDiary ? (
        <S.EmptyState>
          <Truck size={48} strokeWidth={1.5} />
          <h3>Nenhuma viagem em andamento</h3>
          <p>Inicie uma nova viagem para registrar despesas e quilometragem.</p>
          <PrimaryButton onClick={() => setOpenDiaryModal(true)}>
            <Plus size={18} /> Iniciar Nova Viagem
          </PrimaryButton>
          <PrimaryButton
            onClick={() => setOsModal(true)}
            style={{
              background: "transparent",
              border: "1px solid #3b82f6",
              color: "#3b82f6",
            }}
          >
            <ClipboardList size={18} /> Abrir OS
          </PrimaryButton>
        </S.EmptyState>
      ) : (
        /* ── COM diário ativo ── */
        <S.DiaryCard>
          <S.DiaryHeader>
            <S.DiaryInfo>
              <h3>
                <S.ActiveDot /> Viagem em Andamento
              </h3>
              <span>
                <Truck size={13} />
                {activeDiary.vehicleId?.plate} —{" "}
                {activeDiary.vehicleId?.vehicleModel}
              </span>
              <span>
                <MapPin size={13} />
                {activeDiary.routeId?.name ?? "Rota não informada"}
              </span>
            </S.DiaryInfo>
            <S.DiaryStats>
              <div>
                <label>KM Inicial</label>
                <span>{renderKm(activeDiary.kmStart)}</span>
              </div>
              <div>
                <label>Total Despesas</label>
                <span style={{ color: "#ef4444" }}>
                  {renderCurrency(totalExpenses)}
                </span>
              </div>
            </S.DiaryStats>
          </S.DiaryHeader>

          <S.ExpensesSection>
            <S.ExpensesSectionHeader>
              <h4>Despesas ({expenses.length})</h4>
              <PrimaryButton
                onClick={() => {
                  setExpenseType("COMBUSTIVEL");
                  setExpenseForm({});
                  setAddExpenseModal(true);
                }}
                style={{ padding: "8px 16px", fontSize: "13px" }}
              >
                <Plus size={16} /> Adicionar
              </PrimaryButton>
            </S.ExpensesSectionHeader>

            {expenses.length === 0 ? (
              <p
                style={{
                  color: "#71717a",
                  fontSize: "13px",
                  textAlign: "center",
                  padding: "24px 0",
                }}
              >
                Nenhuma despesa registrada ainda.
              </p>
            ) : (
              expenses.map((expense) => {
                const { icon: Icon, color } = getExpenseConfig(expense.type);
                return (
                  <S.ExpenseItem key={expense._id}>
                    <div className="left">
                      <div
                        className="icon"
                        style={{ background: `${color}20` }}
                      >
                        <Icon size={18} color={color} />
                      </div>
                      <div className="info">
                        <span>{getExpenseLabel(expense)}</span>
                        <small>{getExpenseSub(expense)}</small>
                      </div>
                    </div>
                    <div className="right">
                      <strong>
                        {renderCurrency(getExpenseAmount(expense))}
                      </strong>
                      <S.RemoveBtn
                        type="button"
                        onClick={() =>
                          removeExpense(activeDiary._id, expense._id)
                        }
                      >
                        <Trash2 size={15} />
                      </S.RemoveBtn>
                    </div>
                  </S.ExpenseItem>
                );
              })
            )}
          </S.ExpensesSection>

          <S.DiaryActions>
            <S.BtnDanger onClick={() => setCancelConfirm(true)}>
              Cancelar Viagem
            </S.BtnDanger>
            <S.BtnSuccess
              onClick={() => setCloseModal(true)}
              disabled={submitting}
            >
              <CheckCircle size={18} /> Finalizar Viagem
            </S.BtnSuccess>
          </S.DiaryActions>
        </S.DiaryCard>
      )}

      {/* ── Minhas OS ── */}
      {myOS.length > 0 && (
        <S.OSSection>
          <S.OSSectionTitle>🔧 Minhas OS ({myOS.length})</S.OSSectionTitle>
          <S.OSList>
            {myOS.map((os) => (
              <S.OSCard key={os._id}>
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

      {/* ── Modal: Abrir diário ── */}
      <Modal
        isOpen={openDiaryModal}
        onClose={() => setOpenDiaryModal(false)}
        title="Iniciar Nova Viagem"
        onSubmit={handleOpenDiary}
        submitText="Iniciar Viagem"
        cancelText="Cancelar"
        fields={[
          {
            name: "vehicleId",
            label: "Veículo",
            type: "select",
            value: diaryForm.vehicleId,
            required: true,
            options: vehicles.map((v) => ({
              label: `${v.plate} — ${v.vehicleModel}`,
              value: v._id,
            })),
            onChange: (val) => {
              const selected = vehicles.find((v) => v._id === val);
              setDiaryForm((p) => ({
                ...p,
                vehicleId: val,
                kmStart: selected?.currentKm?.toString() ?? "",
              }));
            },
          },
          {
            name: "routeId",
            label: "Rota",
            type: "select",
            value: diaryForm.routeId,
            required: true,
            options: routes.map((r) => ({ label: r.name, value: r._id })),
            onChange: (val) => setDiaryForm((p) => ({ ...p, routeId: val })),
          },
          {
            name: "kmStart",
            label: "KM Inicial",
            type: "number",
            value: diaryForm.kmStart,
            required: true,
            placeholder: "Selecione um veículo...",
            onChange: (val) => setDiaryForm((p) => ({ ...p, kmStart: val })),
          },
        ]}
      />

      {/* ── Modal: Adicionar despesa ── */}
      <Modal
        isOpen={addExpenseModal}
        onClose={() => {
          setAddExpenseModal(false);
          setExpenseForm({});
          setReceiptFile(null);
        }}
        title="Adicionar Despesa"
        onSubmit={handleAddExpense}
        submitText="Salvar Despesa"
        cancelText="Cancelar"
        fields={getExpenseFields(
          expenseType,
          expenseForm,
          setExpenseForm,
          receiptFile,
          setReceiptFile
        )}
      >
        <S.ExpenseTypeGrid style={{ marginBottom: 4 }}>
          {EXPENSE_TYPES.map(({ type, label, icon: Icon, color }) => (
            <S.ExpenseTypeBtn
              key={type}
              type="button"
              $active={expenseType === type}
              $color={color}
              onClick={() => {
                setExpenseType(type);
                setExpenseForm({});
              }}
            >
              <Icon size={20} />
              <span>{label}</span>
            </S.ExpenseTypeBtn>
          ))}
        </S.ExpenseTypeGrid>
      </Modal>

      {/* ── Modal: Fechar diário ── */}
      <Modal
        isOpen={closeModal}
        onClose={() => setCloseModal(false)}
        title="Finalizar Viagem"
        onSubmit={handleCloseDiary}
        submitText="Finalizar"
        cancelText="Cancelar"
        fields={[
          {
            name: "kmEnd",
            label: "KM Final",
            type: "number",
            value: kmEnd,
            required: true,
            placeholder: `Maior que ${renderKm(activeDiary?.kmStart ?? 0)}`,
            onChange: (val: string) => setKmEnd(val),
          },
          ...(veiculoTemHorimetro
            ? [
                {
                  name: "horimetroEnd",
                  label: "Horímetro Final (horas)",
                  type: "number",
                  value: horimetroEnd,
                  required: true,
                  placeholder: `Atual: ${
                    activeDiary?.vehicleId?.currentHorimetro ?? 0
                  }h`,
                  onChange: (val: string) => setHorimetroEnd(val),
                },
              ]
            : []),
        ]}
      />

      {/* ── Modal: Abrir OS ── */}
      <Modal
        isOpen={osModal}
        onClose={() => {
          setOsModal(false);
          setOsForm(DEFAULT_OS_FORM);
          setArquivoFile(null);
        }}
        title="Abrir Ordem de Serviço"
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

      {/* ── Confirm: Cancelar viagem ── */}
      <ConfirmDialog
        isOpen={cancelConfirm}
        title="Cancelar Viagem"
        description="Tem certeza? O veículo voltará a ficar disponível e as despesas registradas serão perdidas."
        confirmText="Cancelar Viagem"
        variant="danger"
        onCancel={() => setCancelConfirm(false)}
        onConfirm={async () => {
          if (!activeDiary) return;
          await cancelDiary(activeDiary._id);
          setCancelConfirm(false);
        }}
      />
    </S.Container>
  );
}
