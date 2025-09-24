import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "user" model, go to https://mycards.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "DataModel-AppAuth-User",
  fields: {
    email: {
      type: "email",
      validations: { required: true, unique: true },
      storageKey: "Tlnucj0phDOR",
    },
    emailVerificationToken: {
      type: "string",
      storageKey: "n6Ns3T6Y8SF-",
    },
    emailVerificationTokenExpiration: {
      type: "dateTime",
      includeTime: true,
      storageKey: "DTW_f8_qkiHd",
    },
    emailVerified: {
      type: "boolean",
      default: false,
      storageKey: "_TQ065hy28UR",
    },
    firstName: { type: "string", storageKey: "roXCnAcdjzMO" },
    googleImageUrl: { type: "url", storageKey: "8LvuRhWx157n" },
    googleProfileId: { type: "string", storageKey: "dPm6ADS1e39o" },
    lastName: { type: "string", storageKey: "6LZj_MTGd3Io" },
    lastSignedIn: {
      type: "dateTime",
      includeTime: true,
      storageKey: "Q4-rXXEpZ-0c",
    },
    password: {
      type: "password",
      validations: { strongPassword: true },
      storageKey: "_fgjRkgCLV0l",
    },
    profilePicture: {
      type: "file",
      allowPublicAccess: true,
      storageKey: "APeZEFlKJLwU",
    },
    resetPasswordToken: {
      type: "string",
      storageKey: "zh14BR81OgEd",
    },
    resetPasswordTokenExpiration: {
      type: "dateTime",
      includeTime: true,
      storageKey: "mzFCk5tcpoto",
    },
    roles: {
      type: "roleList",
      default: ["unauthenticated"],
      storageKey: "EJIWncffCQWr",
    },
  },
};
