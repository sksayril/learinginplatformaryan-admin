import { Schema, model, models } from "mongoose";

export interface IModulePermission {
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
  manage: boolean;
}

export interface IRole {
  name: string;
  description: string;
  permissions: Record<string, IModulePermission>;
  active: boolean;
}

const RoleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "", trim: true },
    permissions: { type: Schema.Types.Mixed, default: {} },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Role = models.Role || model<IRole>("Role", RoleSchema);

export default Role;
