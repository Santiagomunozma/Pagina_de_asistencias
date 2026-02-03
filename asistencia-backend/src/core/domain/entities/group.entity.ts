export class Group {
  id!: string;
  name!: string;
  room!: string | null;
  createdAt!: Date;

  constructor(partial: Partial<Group>) {
    Object.assign(this, partial);
  }
}
