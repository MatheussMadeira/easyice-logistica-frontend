import type { ReactNode } from "react";
import * as S from "./styles";

export interface Column<T> {
  key: string;
  label: string;
  render?: (row: T) => ReactNode;
  width?: number;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  loading?: boolean;
  skeletonRows?: number;
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  loading = false,
  skeletonRows = 5,
}: TableProps<T>) {
  return (
    <S.TableWrapper>
      <S.StyledTable>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={
                  col.width
                    ? {
                        minWidth: col.width,
                        width: col.width,
                        whiteSpace: "nowrap",
                      }
                    : undefined
                }
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            Array.from({ length: skeletonRows }).map((_, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col) => (
                  <td key={col.key}>
                    <S.Skeleton />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ textAlign: "center", padding: "32px" }}
              >
                Nenhum registro encontrado.
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={keyExtractor(row)}>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={col.key === "actions" ? "actions" : ""}
                    style={
                      col.width
                        ? {
                            minWidth: col.width,
                            width: col.width,
                            whiteSpace: "nowrap",
                          }
                        : undefined
                    }
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as any)[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </S.StyledTable>
    </S.TableWrapper>
  );
}
