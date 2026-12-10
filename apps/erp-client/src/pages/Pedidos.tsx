import { useState } from "react";
import { AlertCircle, Folder } from "lucide-react";

type ScreenState =
  | "draft"
  | "confirmed"
  | "fieldError"
  | "submitError"
  | "insufficientStock";

export default function Pedidos() {
  const [screenState, setScreenState] =
    useState<ScreenState>("draft");

  const [cliente] = useState("Maria Souza");
  const [quantidade, setQuantidade] = useState("12");

  const hasFieldError = screenState === "fieldError";

  return (
    <section className="max-w-5xl">
      <p className="text-sm text-ink-muted">
        D · pedido
      </p>

      <h1 className="mt-4 text-[28px] font-semibold leading-tight">
        Pedido
      </h1>

      <p className="mt-1 text-ink-muted">
        Preencha os dados e salve.
      </p>

      {/* Apenas para testar os estados */}
      <div className="mt-4 flex gap-2 flex-wrap">
        <button
          onClick={() => setScreenState("draft")}
          className="rounded-md border border-line px-3 py-1 text-sm"
        >
          Rascunho
        </button>

        <button
          onClick={() => setScreenState("confirmed")}
          className="rounded-md border border-line px-3 py-1 text-sm"
        >
          Confirmado
        </button>

        <button
          onClick={() => setScreenState("fieldError")}
          className="rounded-md border border-line px-3 py-1 text-sm"
        >
          Erro Campo
        </button>

        <button
          onClick={() => setScreenState("submitError")}
          className="rounded-md border border-line px-3 py-1 text-sm"
        >
          Erro Envio
        </button>

        <button
          onClick={() => setScreenState("insufficientStock")}
          className="rounded-md border border-line px-3 py-1 text-sm"
        >
          Sem Saldo
        </button>
      </div>

      <div className="mt-6 rounded-xl bg-surface p-7 shadow-card">
        {screenState === "submitError" && (
          <BannerError message="Não foi possível salvar a quantidade. Tente de novo." />
        )}

        {screenState === "insufficientStock" && (
          <BannerError message="Não há saldo suficiente para confirmar." />
        )}

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-action text-white">
            <Folder size={16} />
          </div>

          <h2 className="text-lg font-semibold">
            Pedido
          </h2>
        </div>

        <div className="mt-4">
          {screenState === "confirmed" ? (
            <span className="rounded-full bg-action-subtle px-2 py-1 text-xs text-action-text">
              Confirmada
            </span>
          ) : (
            <span className="rounded-full bg-neutral-subtle px-2 py-1 text-xs text-ink-muted">
              Rascunho
            </span>
          )}
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm">
              <span className="text-alert">*</span>{" "}
              Cliente
            </label>

            <input
              value={cliente}
              readOnly
              className="
                h-10
                w-full
                rounded-md
                border
                border-line-strong
                bg-surface
                px-3
                outline-none
              "
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">
              <span className="text-alert">*</span>{" "}
              Quantidade
            </label>

            <input
              value={
                screenState === "fieldError"
                  ? ""
                  : quantidade
              }
              onChange={(e) =>
                setQuantidade(e.target.value)
              }
              readOnly={screenState === "confirmed"}
              className={`
                h-10
                w-full
                rounded-md
                border
                px-3
                outline-none
                ${
                  hasFieldError ||
                  screenState === "submitError"
                    ? "border-red-500"
                    : "border-line-strong"
                }
              `}
            />

            {hasFieldError && (
              <div className="mt-2 flex items-center gap-2 text-sm text-alert">
                <AlertCircle size={14} />
                Informe a quantidade.
              </div>
            )}

            {screenState === "submitError" && (
              <div className="mt-2 flex items-center gap-2 text-sm text-alert">
                <AlertCircle size={14} />
                Não foi possível salvar a quantidade.
              </div>
            )}
          </div>

          <div className="pt-1">
            <span>Total</span>

            <span className="ml-2 font-medium">
              R$ 18,00
            </span>
          </div>

          <div className="flex gap-3">
            <button
              className="
                rounded-md
                border
                border-line-strong
                px-4
                py-2
              "
            >
              Cancelar
            </button>

            {screenState === "draft" && (
              <button
                className="
                  rounded-md
                  bg-action
                  px-4
                  py-2
                  text-white
                "
              >
                Confirmar
              </button>
            )}
          </div>

          <button
            className="
              text-sm
              text-action
              hover:underline
            "
          >
            Voltar ao caminho
          </button>
        </div>
      </div>
    </section>
  );
}

function BannerError({
  message,
}: {
  message: string;
}) {
  return (
    <div
      className="
        mb-6
        flex
        items-center
        gap-3
        rounded-md
        border
        border-red-200
        bg-alert-subtle
        px-4
        py-3
      "
    >
      <AlertCircle
        size={18}
        className="text-alert"
      />

      <span className="text-sm text-alert">
        {message}
      </span>
    </div>
  );
}
