import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "card" model, go to https://mycards.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "lEaL9_EgES5S",
  comment:
    "This model represents a note/card in the Google Keep clone, storing its content and associated metadata.",
  fields: {
    backgroundColor: { type: "string", storageKey: "qfoOd7GNdTtv" },
    content: {
      type: "string",
      validations: { required: true },
      storageKey: "RcVCtf9QlcOd",
    },
    positionX: { type: "number", storageKey: "OfS_6eR-0WAi" },
    positionY: {
      type: "number",
      decimals: 2,
      storageKey: "xsqTHA4P7DRJ",
    },
    user: {
      type: "belongsTo",
      validations: { required: true },
      parent: { model: "user" },
      storageKey: "KYVY1GKKtsUz",
    },
  },
};
