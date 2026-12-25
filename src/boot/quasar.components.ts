import { defineBoot } from "#q-app";
import { QCard } from "quasar";

export default defineBoot(() => {
  QCard.props.flat = {
    type: Boolean,
    default: true,
  };
});
