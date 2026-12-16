import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { getAllSegments, getStoreById } from "@/lib/server/queries";
import { deleteStoreAction } from "@/lib/server/actions/stores";
import { PageHeader } from "../../_components/PageHeader";
import { StoreForm } from "../StoreForm";
import { DeleteButton } from "../../_components/DeleteButton";
import { storePath } from "@/lib/utils";

export const metadata = { title: "Editar loja" };

const actionCls = "inline-flex min-h-10 items-center gap-2 rounded-button border border-border-default bg-white px-4 text-xs font-medium text-brand-navy transition-colors hover:bg-surface-soft";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditStorePage({ params }: PageProps) {
  const { id } = await params;
  const storeId = Number(id);
  if (!Number.isInteger(storeId)) notFound();

  const [store, segments] = await Promise.all([
    getStoreById(storeId),
    getAllSegments(),
  ]);
  if (!store) notFound();

  const handleDelete = deleteStoreAction.bind(null, storeId);

  return (
    <div>
      <PageHeader
        title={store.name}
        description={`Página da loja: ${storePath(store.slug)}`}
        backHref="/admin/stores"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link href={storePath(store.slug)} target="_blank" rel="noopener noreferrer" className={actionCls}>
              Ver página
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`/admin/seo/page?key=${encodeURIComponent(`store:${store.id}`)}`} className={actionCls}>
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Editar SEO
            </Link>
            <DeleteButton
              action={handleDelete}
              confirmMessage={`Tem certeza que deseja excluir "${store.name}"?`}
            />
          </div>
        }
      />
      <div className="rounded-[20px] border border-border-default bg-white p-6 shadow-card sm:p-8">
        <StoreForm segments={segments} store={store} />
      </div>
    </div>
  );
}
