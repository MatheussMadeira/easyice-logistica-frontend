import * as S from "./styles";

interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <S.Container>
      <h1>{title}</h1>
      <p>{description}</p>
    </S.Container>
  );
}
