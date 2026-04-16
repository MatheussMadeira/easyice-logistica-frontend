import { Fuel, Receipt } from "lucide-react"; // 👈 Wrench removido
import type { DiaryDetail, DiaryExpenseDetail } from "./types";
import { renderKm, renderCurrency } from "../../utils/columnRenderers";
import * as S from "./styles";

// ── Mappers ──────────────────────────────────────────
const fuelTypeLabel: Record<string, string> = {
  DIESEL: "Diesel",
  ARLA: "Arla",
  FLEX: "Flex",
  GASOLINA: "Gasolina",
};

const gasStationLabel: Record<string, string> = {
  CONVENIADO: "🏪 Conveniado",
  ESTRADA: "🛣️ Estrada",
};

const categoryLabel: Record<string, string> = {
  ALIMENTACAO: "Alimentação",
  HOSPEDAGEM: "Hospedagem",
  OUTROS: "Outros",
};

const statusLabel: Record<string, string> = {
  ABERTO: "Aberto",
  FECHADO: "Fechado",
  CANCELADO: "Cancelado",
};

const statusColor: Record<string, string> = {
  ABERTO: "#3b82f6",
  FECHADO: "#10b981",
  CANCELADO: "#ef4444",
};

// ── Cartão de despesa ────────────────────────────────
function ExpenseItem({ expense }: { expense: DiaryExpenseDetail }) {
  const isFuel = expense.type === "COMBUSTIVEL";
  const isGeneric = expense.type === "DESPESA_GENERICA";

  const typeLabel = isFuel ? "Combustível" : "Despesa";
  const TypeIcon = isFuel ? Fuel : Receipt;

  return (
    <S.ExpenseCard>
      <S.ExpenseCardHeader>
        <div>
          <TypeIcon size={16} />
          <span>{typeLabel}</span>
        </div>
        <strong>{renderCurrency(expense.amount)}</strong>
      </S.ExpenseCardHeader>

      <S.ExpenseCardDetails>
        {/* ── Combustível ── */}
        {isFuel && (
          <>
            {expense.fuelType && (
              <S.ExpenseTag>{fuelTypeLabel[expense.fuelType]}</S.ExpenseTag>
            )}
            {expense.liters && <S.ExpenseTag>{expense.liters}L</S.ExpenseTag>}
            {expense.value && (
              <S.ExpenseTag>{renderCurrency(expense.value)}/L</S.ExpenseTag>
            )}
            {expense.km && <S.ExpenseTag>{renderKm(expense.km)}</S.ExpenseTag>}
            {expense.gasStationName && (
              <S.ExpenseTag>
                {gasStationLabel[expense.gasStationName] ??
                  expense.gasStationName}
              </S.ExpenseTag>
            )}
          </>
        )}

        {/* ── Despesa genérica ── */}
        {isGeneric && (
          <>
            {expense.category && (
              <S.ExpenseTag>{categoryLabel[expense.category]}</S.ExpenseTag>
            )}
            {expense.description && (
              <S.ExpenseTag>{expense.description}</S.ExpenseTag>
            )}
          </>
        )}
      </S.ExpenseCardDetails>

      {/* ── Nota fiscal ── */}
      {expense.receiptImageUrl && (
        <S.ReceiptWrapper>
          <S.ReceiptLabel>🧾 Nota Fiscal</S.ReceiptLabel>
          <S.ReceiptImageLink
            href={expense.receiptImageUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Abrir em tamanho original"
          >
            <S.ReceiptImage src={expense.receiptImageUrl} alt="Nota fiscal" />
            <S.ReceiptOverlay>🔍 Ver original</S.ReceiptOverlay>
          </S.ReceiptImageLink>
        </S.ReceiptWrapper>
      )}
    </S.ExpenseCard>
  );
}

// ── Modal principal ──────────────────────────────────
interface DiaryDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  detail: DiaryDetail | null;
  loading?: boolean;
}

export function DiaryDetailModal({
  isOpen,
  onClose,
  detail,
  loading,
}: DiaryDetailModalProps) {
  if (!isOpen) return null;

  const { diary, expenses } = detail ?? { diary: null, expenses: [] };

  // 👇 Cálculo simplificado — sem MANUTENCAO
  const totalExpenses = expenses.reduce((acc, e) => acc + (e.amount ?? 0), 0);

  return (
    <S.Overlay onClick={onClose}>
      <S.Container onClick={(e) => e.stopPropagation()}>
        <S.Header>
          <div>
            <h2>Diário de Bordo</h2>
            <span>
              {diary?.userId?.name} •{" "}
              {diary?.date
                ? new Date(diary.date).toLocaleDateString("pt-BR")
                : "—"}
            </span>
          </div>
          <button onClick={onClose}>✕</button>
        </S.Header>

        <S.Body>
          {loading ? (
            <p style={{ color: "#71717a", textAlign: "center" }}>
              Carregando...
            </p>
          ) : diary ? (
            <>
              {/* ── Informações Gerais ── */}
              <S.Section>
                <S.SectionTitle>Informações Gerais</S.SectionTitle>
                <S.InfoGrid>
                  <S.InfoItem>
                    <label>Motorista</label>
                    <span>{diary.userId?.name}</span>
                  </S.InfoItem>
                  <S.InfoItem>
                    <label>Veículo</label>
                    <span>
                      {diary.vehicleId?.plate} — {diary.vehicleId?.vehicleModel}
                    </span>
                  </S.InfoItem>
                  <S.InfoItem>
                    <label>Rota</label>
                    <span>{diary.routeId?.name ?? "—"}</span>
                  </S.InfoItem>
                  <S.InfoItem>
                    <label>Status</label>
                    <span style={{ color: statusColor[diary.status] }}>
                      {statusLabel[diary.status]}
                    </span>
                  </S.InfoItem>
                  {diary.description && (
                    <S.InfoItem style={{ gridColumn: "1 / -1" }}>
                      <label>Descrição</label>
                      <span>{diary.description}</span>
                    </S.InfoItem>
                  )}
                </S.InfoGrid>
              </S.Section>

              <S.Divider />

              {/* ── Quilometragem ── */}
              <S.Section>
                <S.SectionTitle>Quilometragem</S.SectionTitle>
                <S.InfoGrid>
                  <S.InfoItem>
                    <label>KM Inicial</label>
                    <span>{renderKm(diary.kmStart)}</span>
                  </S.InfoItem>
                  <S.InfoItem>
                    <label>KM Final</label>
                    <span>
                      {diary.kmEnd ? renderKm(diary.kmEnd) : "Em aberto"}
                    </span>
                  </S.InfoItem>
                  <S.InfoItem>
                    <label>Total Percorrido</label>
                    <span>
                      {diary.kmEnd
                        ? renderKm(diary.kmEnd - diary.kmStart)
                        : "—"}
                    </span>
                  </S.InfoItem>
                </S.InfoGrid>
              </S.Section>

              <S.Divider />

              {/* ── Financeiro ── */}
              <S.Section>
                <S.SectionTitle>Financeiro</S.SectionTitle>
                <div>
                  <S.FinancialRow>
                    <span>Diárias</span>
                    <strong>{renderCurrency(diary.dailyAllowance)}</strong>
                  </S.FinancialRow>
                  <S.FinancialRow>
                    <span>Total de Despesas</span>
                    <strong>{renderCurrency(totalExpenses)}</strong>
                  </S.FinancialRow>
                  <S.FinancialRow className="total">
                    <span>Total a Pagar</span>
                    <strong>{renderCurrency(diary.totalToPay)}</strong>
                  </S.FinancialRow>
                </div>
              </S.Section>

              {/* ── Despesas ── */}
              {expenses.length > 0 ? (
                <>
                  <S.Divider />
                  <S.Section>
                    <S.SectionTitle>
                      Despesas ({expenses.length})
                    </S.SectionTitle>
                    {expenses.map((expense) => (
                      <ExpenseItem key={expense._id} expense={expense} />
                    ))}
                  </S.Section>
                </>
              ) : (
                <>
                  <S.Divider />
                  <p style={{ color: "#71717a", fontSize: "14px", margin: 0 }}>
                    Nenhuma despesa registrada neste diário.
                  </p>
                </>
              )}
            </>
          ) : null}
        </S.Body>

        <S.Footer>
          <button onClick={onClose}>Fechar</button>
        </S.Footer>
      </S.Container>
    </S.Overlay>
  );
}
