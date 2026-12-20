import { Link } from "@tanstack/react-router";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COLLECTIONS, STYLES } from "@/config/collections";
import {
  MAX_IMAGES,
  buildQuoteMessage,
  quoteSchema,
  type QuoteField,
  type QuoteInput,
} from "@/lib/quote";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cta } from "./ui";

type Errors = Partial<Record<QuoteField, string>>;

const FIELD_ORDER: QuoteField[] = [
  "name",
  "phone",
  "category",
  "quantity",
  "style",
  "scenery",
  "idea",
  "notes",
  "consent",
];

const control =
  "block min-h-12 w-full rounded-none border border-input bg-background/40 px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus-visible:outline-hidden aria-[invalid=true]:border-destructive";

function validate(values: QuoteInput): Errors {
  const result = quoteSchema.safeParse(values);
  if (result.success) return {};
  const errors: Errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as QuoteField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

function Field({
  id,
  label,
  optional,
  error,
  valid,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error: string | undefined;
  valid: boolean;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-foreground">
          {label}
          {optional ? <span className="ml-2 normal-case tracking-normal text-muted-foreground">(opcional)</span> : null}
        </label>
        {valid ? <CheckCircle2 className="size-4 text-gold" aria-hidden="true" /> : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-erro`} role="alert" className="mt-2 flex items-start gap-2 text-sm text-destructive">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-dica`} className="mt-2 text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function QuoteForm({ initialCategory = "" }: { initialCategory?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<QuoteInput>({
    name: "",
    phone: "",
    category: initialCategory,
    quantity: "",
    style: "",
    scenery: "",
    idea: "",
    notes: "",
    consent: false,
  });
  const [touched, setTouched] = useState<Partial<Record<QuoteField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const allErrors = validate(values);
  const shown = (field: QuoteField) => (submitted || touched[field] ? allErrors[field] : undefined);
  const isValid = (field: QuoteField) =>
    Boolean(touched[field] || submitted) && !allErrors[field] && values[field] !== "";

  const set = <K extends QuoteField>(field: K, value: QuoteInput[K]) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSentUrl(null);
  };
  const touch = (field: QuoteField) => setTouched((t) => ({ ...t, [field]: true }));

  const aria = (field: QuoteField, id: string, hint?: boolean) => {
    const error = shown(field);
    const describedBy = error ? `${id}-erro` : hint ? `${id}-dica` : undefined;
    return {
      id,
      "aria-invalid": Boolean(error),
      ...(describedBy ? { "aria-describedby": describedBy } : {}),
    };
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errors = validate(values);
    const firstInvalid = FIELD_ORDER.find((f) => errors[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#orcamento-${firstInvalid}`)?.focus();
      return;
    }
    const url = whatsappUrl(buildQuoteMessage(values));
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const errorCount = submitted ? Object.keys(allErrors).length : 0;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Pedido de orçamento" className="grid gap-6 sm:grid-cols-2">
      <Field id="orcamento-name" label="Nome completo" error={shown("name")} valid={isValid("name")} className="sm:col-span-2">
        <input
          {...aria("name", "orcamento-name")}
          className={control}
          type="text"
          autoComplete="name"
          maxLength={100}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          onBlur={() => touch("name")}
        />
      </Field>

      <Field id="orcamento-phone" label="WhatsApp com DDD" error={shown("phone")} valid={isValid("phone")}>
        <input
          {...aria("phone", "orcamento-phone")}
          className={control}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(44) 99999-9999"
          maxLength={20}
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          onBlur={() => touch("phone")}
        />
      </Field>

      <Field
        id="orcamento-quantity"
        label="Quantidade de imagens"
        error={shown("quantity")}
        valid={isValid("quantity")}
      >
        <input
          {...aria("quantity", "orcamento-quantity")}
          className={control}
          type="text"
          inputMode="numeric"
          placeholder="Ex.: 5"
          maxLength={3}
          value={values.quantity}
          onChange={(e) => set("quantity", e.target.value)}
          onBlur={() => touch("quantity")}
        />
      </Field>

      <Field id="orcamento-category" label="Categoria do ensaio" error={shown("category")} valid={isValid("category")}>
        <Select
          value={values.category}
          onValueChange={(v) => {
            set("category", v);
            touch("category");
          }}
        >
          <SelectTrigger {...aria("category", "orcamento-category")} className={cn(control, "flex h-auto items-center justify-between text-left")}>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent className="rounded-none">
            {COLLECTIONS.map((c) => (
              <SelectItem key={c.slug} value={c.name} className="min-h-11 rounded-none text-base">
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field id="orcamento-style" label="Estilo artístico" error={shown("style")} valid={isValid("style")}>
        <Select
          value={values.style}
          onValueChange={(v) => {
            set("style", v);
            touch("style");
          }}
        >
          <SelectTrigger {...aria("style", "orcamento-style")} className={cn(control, "flex h-auto items-center justify-between text-left")}>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent className="rounded-none">
            {STYLES.map((s) => (
              <SelectItem key={s} value={s} className="min-h-11 rounded-none text-base">
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field
        id="orcamento-scenery"
        label="Cenário desejado"
        error={shown("scenery")}
        valid={isValid("scenery")}
        className="sm:col-span-2"
      >
        <input
          {...aria("scenery", "orcamento-scenery")}
          className={control}
          type="text"
          placeholder="Ex.: palácio europeu ao pôr do sol"
          maxLength={200}
          value={values.scenery}
          onChange={(e) => set("scenery", e.target.value)}
          onBlur={() => touch("scenery")}
        />
      </Field>

      <Field
        id="orcamento-idea"
        label="Descrição da ideia"
        error={shown("idea")}
        valid={isValid("idea")}
        hint={`${values.idea.length}/800 caracteres`}
        className="sm:col-span-2"
      >
        <textarea
          {...aria("idea", "orcamento-idea", true)}
          className={cn(control, "min-h-36 resize-y")}
          maxLength={800}
          placeholder="Conte quem aparece na imagem, as roupas, o clima e o que você imagina."
          value={values.idea}
          onChange={(e) => set("idea", e.target.value)}
          onBlur={() => touch("idea")}
        />
      </Field>

      <Field
        id="orcamento-notes"
        label="Observações adicionais"
        optional
        error={shown("notes")}
        valid={false}
        className="sm:col-span-2"
      >
        <textarea
          {...aria("notes", "orcamento-notes")}
          className={cn(control, "min-h-24 resize-y")}
          maxLength={500}
          value={values.notes}
          onChange={(e) => set("notes", e.target.value)}
          onBlur={() => touch("notes")}
        />
      </Field>

      <div className="sm:col-span-2">
        <div className="flex items-start gap-4">
          <Checkbox
            {...aria("consent", "orcamento-consent")}
            checked={values.consent}
            onCheckedChange={(c) => {
              set("consent", c === true);
              touch("consent");
            }}
            className="mt-0.5 size-6 rounded-none border-input data-[state=checked]:border-gold data-[state=checked]:bg-gold data-[state=checked]:text-ink"
          />
          <label htmlFor="orcamento-consent" className="text-sm leading-relaxed text-muted-foreground">
            Autorizo o uso dos dados informados exclusivamente para responder à minha solicitação
            de orçamento. Li e concordo com a{" "}
            <Link to="/privacidade" className="text-gold underline underline-offset-4">
              Política de Privacidade
            </Link>
            .
          </label>
        </div>
        {shown("consent") ? (
          <p id="orcamento-consent-erro" role="alert" className="mt-2 flex items-start gap-2 text-sm text-destructive">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {shown("consent")}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        {errorCount > 0 ? (
          <p role="status" className="mb-4 text-sm text-destructive">
            {errorCount === 1
              ? "Revise 1 campo destacado para continuar."
              : `Revise os ${errorCount} campos destacados para continuar.`}
          </p>
        ) : null}
        <button type="submit" className={cta({ variant: "whatsapp", full: true })}>
          <WhatsAppIcon />
          Enviar orçamento pelo WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Ao clicar, o WhatsApp abre com a mensagem pronta. Revise e toque em enviar para concluir.
          Nenhum dado fica guardado neste site. Quantidade máxima por pedido: {MAX_IMAGES} imagens.
        </p>

        {sentUrl ? (
          <div role="status" className="mt-6 border border-gold/60 p-5">
            <p className="font-display text-2xl">Sua mensagem está pronta.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              O WhatsApp foi aberto em outra janela. O pedido só chega ao estúdio depois que você
              enviar a mensagem por lá.
            </p>
            <a
              href={sentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(cta({ variant: "outline" }), "mt-4")}
            >
              Abrir o WhatsApp novamente
            </a>
          </div>
        ) : null}
      </div>
    </form>
  );
}
