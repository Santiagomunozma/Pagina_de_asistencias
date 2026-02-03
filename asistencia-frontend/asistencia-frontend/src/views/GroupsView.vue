<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import { groupsService } from "../services/groups";
import type { Group } from "../types";

const { t } = useI18n();

const groups = ref<Group[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const editing = ref<Group | null>(null);

const form = reactive({
  name: "",
  room: "",
});

const loadGroups = async () => {
  loading.value = true;
  error.value = null;
  try {
    groups.value = await groupsService.list();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Error al cargar grupos";
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  form.name = "";
  form.room = "";
  editing.value = null;
};

const submit = async () => {
  if (!form.name.trim()) return;
  try {
    if (editing.value) {
      await groupsService.update(editing.value.id, {
        name: form.name,
        room: form.room || undefined,
      });
    } else {
      await groupsService.create({ name: form.name, room: form.room || undefined });
    }
    resetForm();
    await loadGroups();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo guardar";
  }
};

const editGroup = (group: Group) => {
  editing.value = group;
  form.name = group.name;
  form.room = group.room ?? "";
};

const removeGroup = async (group: Group) => {
  const message = t("confirm.deleteGroup", { name: group.name });
  if (!confirm(message)) return;
  try {
    await groupsService.remove(group.id);
    await loadGroups();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo eliminar";
  }
};

onMounted(loadGroups);
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-semibold">{{ t("groups.title") }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ t("groups.subtitle") }}</p>
      </div>
      <span class="chip">{{ t("common.total") }}: {{ groups.length }}</span>
    </header>

    <div class="card">
      <div class="card-body">
        <h3 class="text-sm font-semibold text-slate-700">
          {{ editing ? t("groups.edit") : t("groups.new") }}
        </h3>
        <div class="mt-3 grid gap-3 md:grid-cols-3">
        <input
          v-model="form.name"
          type="text"
          :placeholder="t('groups.name')"
          class="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400"
        />
        <input
          v-model="form.room"
          type="text"
          :placeholder="t('groups.room')"
          class="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400"
        />
        <div class="flex gap-2">
          <button
            class="btn-primary"
            @click="submit"
          >
            {{ editing ? t("common.save") : t("common.create") }}
          </button>
          <button
            v-if="editing"
            class="btn-secondary"
            @click="resetForm"
          >
            {{ t("common.cancel") }}
          </button>
        </div>
        </div>
        <p v-if="error" class="mt-3 text-sm text-red-600">{{ error }}</p>
      </div>
    </div>

    <div class="card">
      <div class="card-header">{{ t("groups.list") }}</div>
      <div v-if="loading" class="card-body text-sm text-slate-500">{{ t("common.loading") }}</div>
      <div v-else-if="groups.length === 0" class="card-body text-sm text-slate-500">
        {{ t("groups.empty") }}
      </div>
      <table v-else class="w-full text-sm">
        <thead class="bg-slate-100 text-left text-xs uppercase text-slate-500">
          <tr>
            <th class="px-4 py-2">{{ t("groups.name") }}</th>
            <th class="px-4 py-2">{{ t("groups.room") }}</th>
            <th class="px-4 py-2 text-right">{{ t("common.actions") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="group in groups" :key="group.id" class="border-t">
            <td class="px-4 py-2">{{ group.name }}</td>
            <td class="px-4 py-2">{{ group.room ?? "-" }}</td>
            <td class="px-4 py-2 text-right">
              <button class="mr-2 text-blue-600 hover:underline" @click="editGroup(group)">
                {{ t("common.edit") }}
              </button>
              <button class="text-red-600 hover:underline" @click="removeGroup(group)">
                {{ t("common.delete") }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
