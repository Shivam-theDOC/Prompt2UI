import TableBlock from "../components/blocks/TableBlock";
import TextBlock from "../components/blocks/TextBlock";
import CardListBlock from "../components/blocks/CardListBlock";
import FormBlock from "../components/blocks/FormBlock";

export const registry: Record<string, React.ComponentType<any>> = {
  TEXT: TextBlock,
  TABLE: TableBlock,
  CARD_LIST: CardListBlock,
  FORM: FormBlock,
};