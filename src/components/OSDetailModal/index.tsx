import { renderCurrency } from "../../utils/columnRenderers";
import {
  tipoBadge,
  prioridadeBadge,
  situacaoBadge,
} from "../../pages/Admin/OS/columns";
import type { OrdemServico } from "../../hooks/useOrdemServico";
import * as S from "../DiaryDetailModal/styles";

interface OSDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  os: OrdemServico | null;
}

export function OSDetailModal({ isOpen, onClose, os }: OSDetailModalProps) {
  if (!isOpen || !os) return null;

  const total = (os.valorPecas ?? 0) + (os.valorMaoDeObra ?? 0);

  return (
    <S.Overlay onClick={onClose}>
      <S.Container onClick={(e) => e.stopPropagation()}>
        <S.Header>
          <div>
            <h2>OS #{os.numeroOS}</h2>
            <span>
              {os.veiculo?.plate} — {os.veiculo?.vehicleModel} •{" "}
              {new Date(os.dataAbertura).toLocaleDateString("pt-BR")}
            </span>
          </div>
          <button onClick={onClose}>✕</button>
        </S.Header>

        <S.Body>
          {/* ── Informações Gerais ── */}
          <S.Section>
            <S.SectionTitle>Informações Gerais</S.SectionTitle>
            <S.InfoGrid>
              <S.InfoItem>
                <label>Tipo</label>
                <span>{tipoBadge(os.tipo)}</span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Prioridade</label>
                <span>{prioridadeBadge(os.prioridade)}</span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Situação</label>
                <span>{situacaoBadge(os.situacao)}</span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Solicitante</label>
                <span>{os.solicitante?.name ?? "—"}</span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Executor</label>
                <span>{os.executor?.name ?? "Não atribuído"}</span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Veículo</label>
                <span>
                  {os.veiculo?.plate} — {os.veiculo?.vehicleModel}
                </span>
              </S.InfoItem>
              <S.InfoItem style={{ gridColumn: "1 / -1" }}>
                <label>Descrição</label>
                <span>{os.descricao}</span>
              </S.InfoItem>
              {os.observacoes && (
                <S.InfoItem style={{ gridColumn: "1 / -1" }}>
                  <label>Observações Técnicas</label>
                  <span>{os.observacoes}</span>
                </S.InfoItem>
              )}
            </S.InfoGrid>
          </S.Section>

          <S.Divider />

          {/* ── Datas ── */}
          <S.Section>
            <S.SectionTitle>Datas</S.SectionTitle>
            <S.InfoGrid>
              <S.InfoItem>
                <label>Abertura</label>
                <span>
                  {new Date(os.dataAbertura).toLocaleDateString("pt-BR")}
                </span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Previsão</label>
                <span>
                  {os.dataPrevista
                    ? new Date(os.dataPrevista).toLocaleDateString("pt-BR")
                    : "—"}
                </span>
              </S.InfoItem>
              <S.InfoItem>
                <label>Fechamento</label>
                <span>
                  {os.dataFechamento
                    ? new Date(os.dataFechamento).toLocaleDateString("pt-BR")
                    : "—"}
                </span>
              </S.InfoItem>
            </S.InfoGrid>
          </S.Section>

          {/* ── Financeiro (só se tiver valores) ── */}
          {(os.valorPecas > 0 || os.valorMaoDeObra > 0) && (
            <>
              <S.Divider />
              <S.Section>
                <S.SectionTitle>Financeiro</S.SectionTitle>
                {os.pecasUtilizadas && (
                  <S.InfoItem style={{ marginBottom: 12 }}>
                    <label>Peças Utilizadas</label>
                    <span>{os.pecasUtilizadas}</span>
                  </S.InfoItem>
                )}
                <div>
                  <S.FinancialRow>
                    <span>Valor das Peças</span>
                    <strong>{renderCurrency(os.valorPecas)}</strong>
                  </S.FinancialRow>
                  <S.FinancialRow>
                    <span>Mão de Obra</span>
                    <strong>{renderCurrency(os.valorMaoDeObra)}</strong>
                  </S.FinancialRow>
                  <S.FinancialRow className="total">
                    <span>Total</span>
                    <strong>{renderCurrency(total)}</strong>
                  </S.FinancialRow>
                </div>
              </S.Section>
            </>
          )}

          {/* ── Arquivo (foto ou vídeo) ── */}
          {os.arquivo && (
            <>
              <S.Divider />
              <S.Section>
                <S.SectionTitle>Arquivo</S.SectionTitle>
                {os.arquivo.includes("video") ||
                os.arquivo.match(/\.(mp4|mov|avi|webm)/) ? (
                  <video
                    src={os.arquivo}
                    controls
                    style={{ width: "100%", borderRadius: 8, maxHeight: 300 }}
                  />
                ) : (
                  <a
                    href={os.arquivo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={os.arquivo}
                      alt="Arquivo da OS"
                      style={{
                        width: "100%",
                        borderRadius: 8,
                        maxHeight: 300,
                        objectFit: "cover",
                        cursor: "pointer",
                      }}
                    />
                  </a>
                )}
              </S.Section>
            </>
          )}
        </S.Body>

        <S.Footer>
          <button onClick={onClose}>Fechar</button>
        </S.Footer>
      </S.Container>
    </S.Overlay>
  );
}
