import { z } from "zod";
import type { OpeningSchedule } from "@/lib/opening-schedule";

// Validação da agenda de horários (admin + leitura do banco). Fica separada de
// opening-schedule.ts para que componentes client (OpeningHoursStrip) não
// levem o zod para o bundle do navegador.

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Informe um horário válido.");
const date = z.iso.date("Informe uma data válida.");

const entrySchema = z.discriminatedUnion("closed", [
  z.object({ date, label: z.string().trim().max(80), closed: z.literal(true) }),
  z.object({ date, label: z.string().trim().max(80), closed: z.literal(false), opens: time, closes: time })
    .refine((entry) => entry.closes > entry.opens, { message: "O fechamento deve ser depois da abertura.", path: ["closes"] }),
]);

export const openingScheduleSchema = z.object({
  entries: z.array(entrySchema).max(366, "Cadastre até 366 datas.")
    .refine((entries) => new Set(entries.map((entry) => entry.date)).size === entries.length, "Há datas repetidas na agenda."),
});

// Garante que os tipos escritos à mão em opening-schedule.ts continuam iguais
// ao que o schema produz.
type SchemaOutput = z.infer<typeof openingScheduleSchema>;
type Exact<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const _typesMatch: Exact<SchemaOutput, OpeningSchedule> = true;
void _typesMatch;
