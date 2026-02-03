<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { utils, writeFile } from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { attendancesService } from "../services/attendances";
import { groupsService } from "../services/groups";
import { studentsService } from "../services/students";
import type { Attendance, Group, Student } from "../types";

const { t } = useI18n();
const students = ref<Student[]>([]);
const groups = ref<Group[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const editing = ref<Student | null>(null);
const attendances = ref<Attendance[]>([]);

const form = reactive({
  name: "",
  lastName: "",
  groupId: "",
});

const filters = reactive({
  groupId: "",
  query: "",
  studentId: "",
  startDate: "",
  endDate: "",
});

const loadData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const [studentsData, groupsData, attendancesData] = await Promise.all([
      studentsService.list(),
      groupsService.list(),
      attendancesService.list(),
    ]);
    students.value = studentsData;
    groups.value = groupsData;
    attendances.value = attendancesData;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Error al cargar estudiantes";
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  form.name = "";
  form.lastName = "";
  form.groupId = "";
  editing.value = null;
};

const submit = async () => {
  if (!form.name.trim() || !form.lastName.trim()) return;
  try {
    const payload = {
      name: form.name,
      lastName: form.lastName,
      groupId: form.groupId || null,
    };
    if (editing.value) {
      await studentsService.update(editing.value.id, payload);
    } else {
      await studentsService.create(payload);
    }
    resetForm();
    await loadData();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo guardar";
  }
};

const editStudent = (student: Student) => {
  editing.value = student;
  form.name = student.name;
  form.lastName = student.lastName;
  form.groupId = student.groupId ?? "";
};

const removeStudent = async (student: Student) => {
  const message = t("confirm.deleteStudent", { name: `${student.name} ${student.lastName}` });
  if (!confirm(message)) return;
  try {
    await studentsService.remove(student.id);
    await loadData();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo eliminar";
  }
};

const groupName = (groupId: string | null) =>
  groups.value.find((group) => group.id === groupId)?.name ?? "-";

const isWithinRange = (date: string) => {
  if (!filters.startDate && !filters.endDate) return true;
  const value = new Date(date).toISOString().slice(0, 10);
  if (filters.startDate && value < filters.startDate) return false;
  if (filters.endDate && value > filters.endDate) return false;
  return true;
};

const absencesByStudent = computed(() => {
  const map = new Map<string, number>();
  attendances.value.forEach((attendance) => {
    if (attendance.status !== "ABSENT") return;
    if (!isWithinRange(attendance.date)) return;
    map.set(attendance.studentId, (map.get(attendance.studentId) ?? 0) + 1);
  });
  return map;
});

const filteredStudents = computed(() => {
  const query = filters.query.trim().toLowerCase();
  return students.value.filter((student) => {
    const matchesGroup = filters.groupId ? student.groupId === filters.groupId : true;
    const matchesQuery = query
      ? `${student.name} ${student.lastName}`.toLowerCase().includes(query)
      : true;
    return matchesGroup && matchesQuery;
  });
});

const studentsForFilter = computed(() => {
  if (!filters.groupId) return students.value;
  return students.value.filter((student) => student.groupId === filters.groupId);
});

const selectedStudentAbsences = computed(() => {
  if (!filters.studentId) return null;
  return absencesByStudent.value.get(filters.studentId) ?? 0;
});

const selectedGroupAbsences = computed(() => {
  if (!filters.groupId) return null;
  return students.value
    .filter((student) => student.groupId === filters.groupId)
    .reduce((total, student) => total + (absencesByStudent.value.get(student.id) ?? 0), 0);
});

const exportRows = computed(() =>
  filteredStudents.value.map((student) => ({
    student: `${student.name} ${student.lastName}`,
    group: groupName(student.groupId),
    absences: absencesByStudent.value.get(student.id) ?? 0,
  }))
);

const exportExcel = () => {
  const worksheet = utils.json_to_sheet(exportRows.value);
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Students");
  writeFile(workbook, "students_absences.xlsx");
};

const exportPdf = () => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [[t("common.student"), t("common.group"), t("common.absences")]],
    body: exportRows.value.map((row) => [row.student, row.group, row.absences]),
  });
  doc.save("students_absences.pdf");
};

watch(
  () => filters.groupId,
  () => {
    if (filters.studentId) {
      const exists = studentsForFilter.value.some((student) => student.id === filters.studentId);
      if (!exists) {
        filters.studentId = "";
      }
    }
  }
);

onMounted(loadData);
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-semibold">{{ t("students.title") }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ t("students.subtitle") }}</p>
      </div>
      <span class="chip">{{ t("common.total") }}: {{ students.length }}</span>
    </header>

    <div class="card">
      <div class="card-body">
        <h3 class="text-sm font-semibold text-slate-700">
          {{ editing ? t("students.edit") : t("students.new") }}
        </h3>
        <div class="mt-3 grid gap-3 md:grid-cols-4">
        <input
          v-model="form.name"
          type="text"
          :placeholder="t('students.name')"
          class="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400"
        />
        <input
          v-model="form.lastName"
          type="text"
          :placeholder="t('students.lastName')"
          class="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400"
        />
        <select v-model="form.groupId" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="">{{ t("students.noGroup") }}</option>
          <option v-for="group in groups" :key="group.id" :value="group.id">
            {{ group.name }}
          </option>
        </select>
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
      <div class="card-body">
        <div class="grid gap-3 md:grid-cols-3">
          <select v-model="filters.groupId" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option value="">{{ t("students.allGroups") }}</option>
            <option v-for="group in groups" :key="group.id" :value="group.id">
              {{ group.name }}
            </option>
          </select>
          <input
            v-model="filters.query"
            type="text"
            :placeholder="t('common.search')"
            class="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400"
          />
          <select v-model="filters.studentId" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option value="">{{ t("students.selectStudent") }}</option>
            <option v-for="student in studentsForFilter" :key="student.id" :value="student.id">
              {{ student.name }} {{ student.lastName }}
            </option>
          </select>
        </div>
        <div class="mt-4 grid gap-3 md:grid-cols-3">
          <div>
            <label class="text-xs font-semibold text-slate-500">{{ t("common.startDate") }}</label>
            <input
              v-model="filters.startDate"
              type="date"
              class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-500">{{ t("common.endDate") }}</label>
            <input
              v-model="filters.endDate"
              type="date"
              class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div class="flex items-end gap-2">
            <button class="btn-secondary" @click="exportExcel">{{ t("exports.excel") }}</button>
            <button class="btn-secondary" @click="exportPdf">{{ t("exports.pdf") }}</button>
          </div>
        </div>
        <div class="mt-4 grid gap-3 md:grid-cols-2">
          <div class="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
            <p class="text-slate-500">{{ t("students.groupAbsences") }}</p>
            <p class="text-lg font-semibold text-slate-900">
              {{ selectedGroupAbsences ?? "-" }}
            </p>
          </div>
          <div class="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
            <p class="text-slate-500">{{ t("students.studentAbsences") }}</p>
            <p class="text-lg font-semibold text-slate-900">
              {{ selectedStudentAbsences ?? "-" }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">{{ t("students.list") }}</div>
      <div v-if="loading" class="card-body text-sm text-slate-500">{{ t("common.loading") }}</div>
      <div v-else-if="filteredStudents.length === 0" class="card-body text-sm text-slate-500">
        {{ t("students.empty") }}
      </div>
      <table v-else class="w-full text-sm">
        <thead class="bg-slate-100 text-left text-xs uppercase text-slate-500">
          <tr>
            <th class="px-4 py-2">{{ t("students.name") }}</th>
            <th class="px-4 py-2">{{ t("common.group") }}</th>
            <th class="px-4 py-2">{{ t("common.absences") }}</th>
            <th class="px-4 py-2 text-right">{{ t("common.actions") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in filteredStudents" :key="student.id" class="border-t">
            <td class="px-4 py-2">{{ student.name }} {{ student.lastName }}</td>
            <td class="px-4 py-2">{{ groupName(student.groupId) }}</td>
            <td class="px-4 py-2">
              <span
                class="rounded-full px-2 py-1 text-xs font-semibold"
                :class="(absencesByStudent.get(student.id) ?? 0) > 0
                  ? 'bg-red-100 text-red-700'
                  : 'bg-emerald-100 text-emerald-700'"
              >
                {{ absencesByStudent.get(student.id) ?? 0 }}
              </span>
            </td>
            <td class="px-4 py-2 text-right">
              <button class="mr-2 text-blue-600 hover:underline" @click="editStudent(student)">
                {{ t("common.edit") }}
              </button>
              <button class="text-red-600 hover:underline" @click="removeStudent(student)">
                {{ t("common.delete") }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
