"use client";

import { useActionState, useState } from "react";
import { CheckboxField } from "../_components/CheckboxField";
import { FormStatus } from "../_components/FormStatus";
import {
  createStoreAction,
  updateStoreAction,
  type StoreFormState,
} from "@/lib/server/actions/stores";
import { Field, inputCls } from "../_components/Field";
import { ImageUpload } from "../_components/ImageUpload";
import { imageSpecs } from "@/lib/image-specs";
import { StorePhotosManager } from "./StorePhotosManager";
import type { Segment, Store } from "@/db/schema";

const initial: StoreFormState = { status: "idle" };

interface StoreFormProps {
  segments: Pick<Segment, "id" | "slug" | "name">[];
  store?: Store;
}

export function StoreForm({ segments, store }: StoreFormProps) {
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const action = store
    ? updateStoreAction.bind(null, store.id)
    : createStoreAction;
  const [state, formAction, pending] = useActionState(action, initial);

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};

  return (
    <form action={formAction} onReset={(event) => event.preventDefault()} onSubmit={(event) => { if (uploadingPhotos) event.preventDefault(); }} className="space-y-6">

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome" error={errors.name?.[0]}>
          <input
            name="name"
            defaultValue={store?.name ?? ""}
            required
            className={inputCls}
          />
        </Field>
        <Field
          label="Slug"
          hint={store ? "Define o endereço da página da loja (/lojas/slug). Ao mudar, links já divulgados deixam de funcionar." : "Endereço da página da loja (/lojas/slug). Se ficar em branco, é gerado pelo nome (ex.: Éfata Plus → efata-plus)"}
          error={errors.slug?.[0]}
        >
          <input
            name="slug"
            defaultValue={store?.slug ?? ""}
            className={inputCls}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Segmento"
          hint="Categoria principal"
          error={errors.segment?.[0]}
        >
          <select
            name="segment"
            defaultValue={store?.segment ?? ""}
            required
            className={inputCls}
          >
            <option value="">Selecione…</option>
            {segments.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Instagram (handle)"
          hint="Sem @, ex.: colcci"
          error={errors.instagram?.[0]}
        >
          <input
            name="instagram"
            defaultValue={store?.instagram ?? ""}
            className={inputCls}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ImageUpload
          name="photo"
          label="Foto / Logo"
          hint="Logo da marca"
          spec={imageSpecs.storeLogo}
          defaultValue={store?.photo}
          folder="stores"
          variant="logo"
          error={errors.photo?.[0]}
        />
        <ImageUpload
          name="storefront"
          label="Foto da fachada"
          hint="Imagem principal do card, da página da loja e dos links compartilhados"
          spec={imageSpecs.storefront}
          defaultValue={store?.storefront}
          folder="stores"
          variant="photo"
          error={errors.storefront?.[0]}
        />
      </div>

      <StorePhotosManager defaultPhotos={store?.photos ?? []} onUploadingChange={setUploadingPhotos} fieldError={errors.photos?.[0]} />

      <Field
        label="Descrição"
        hint="Texto informativo sobre a loja, exibido no guia e na página da loja. Também vira a descrição automática nas buscas"
        error={errors.description?.[0]}
      >
        <textarea
          name="description"
          defaultValue={store?.description ?? ""}
          rows={4}
          className={inputCls}
          placeholder="Ex.: Moda feminina casual e festa, com coleções novas toda semana e atendimento personalizado."
        />
      </Field>

      <Field
        label="Categorias"
        hint="Separe por vírgula. Ex.: Moda Feminina, Moda Masculina"
        error={errors.categories?.[0]}
      >
        <input
          name="categories"
          defaultValue={store?.categories?.join(", ") ?? ""}
          className={inputCls}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Telefone" error={errors.phone?.[0]}>
          <input
            name="phone"
            defaultValue={store?.phone ?? ""}
            className={inputCls}
            placeholder="47XXXXXXXXX"
          />
        </Field>
        <Field label="WhatsApp" error={errors.whatsapp?.[0]}>
          <input
            name="whatsapp"
            defaultValue={store?.whatsapp ?? ""}
            className={inputCls}
            placeholder="55XXXXXXXXXXX"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Localização" error={errors.location?.[0]}>
          <input
            name="location"
            defaultValue={store?.location ?? ""}
            required
            className={inputCls}
            placeholder="Bloco A, Loja 12"
          />
        </Field>
        <Field label="Piso" error={errors.floor?.[0]}>
          <input
            name="floor"
            defaultValue={store?.floor ?? "Térreo"}
            className={inputCls}
          />
        </Field>
      </div>

      <CheckboxField
        label="Destaque"
        name="featured"
        option="Em destaque"
        hint="Exibir entre as lojas em destaque na home"
        defaultChecked={store?.featured ?? false}
      />

      <div className="flex items-center justify-end gap-3 border-t border-border-default pt-5">
        <FormStatus state={state} />
        <button
          type="submit"
          disabled={pending || uploadingPhotos}
          className="inline-flex items-center gap-2 rounded-button bg-brand-navy px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-navy/90 disabled:opacity-60"
        >
          {pending ? "Salvando…" : store ? "Salvar alterações" : "Criar loja"}
        </button>
      </div>
    </form>
  );
}
