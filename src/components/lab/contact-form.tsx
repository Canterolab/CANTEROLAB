"use client";

import { type FormEvent, useState } from "react";

/**
 * Formulário de feedback sobre o conteúdo do blog. Enquanto o site não
 * tem um serviço de envio, ele monta a mensagem e abre o aplicativo de
 * e-mail do visitante.
 */
export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nome = String(data.get("nome") ?? "").trim();
    const remetente = String(data.get("email") ?? "").trim();
    const tipo = String(data.get("tipo") ?? "Sugestão de tema").trim();
    const artigo = String(data.get("artigo") ?? "").trim();
    const mensagem = String(data.get("mensagem") ?? "").trim();
    const assunto = `${tipo} — CanteroLab`;
    const body = [
      artigo ? `Artigo ou tema: ${artigo}` : null,
      mensagem,
      "",
      `— ${nome}${remetente ? ` (${remetente})` : ""}`,
    ]
      .filter((linha) => linha !== null)
      .join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="c-form" aria-label="Formulário de feedback sobre o conteúdo" onSubmit={onSubmit}>
      <div className="cl-field">
        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" autoComplete="name" required placeholder="Como posso te chamar?" />
      </div>
      <div className="cl-field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="voce@exemplo.com"
        />
      </div>
      <div className="cl-field">
        <label htmlFor="tipo">Tipo de feedback</label>
        <select id="tipo" name="tipo" defaultValue="Sugestão de tema">
          <option>Sugestão de tema</option>
          <option>Correção ou erro num artigo</option>
          <option>Comentário sobre um estudo</option>
          <option>Outro — sobre o conteúdo</option>
        </select>
      </div>
      <div className="cl-field">
        <label htmlFor="artigo">Artigo ou tema (opcional)</label>
        <input
          id="artigo"
          name="artigo"
          placeholder="Ex.: Investigando uma query que estava consumindo CPU"
        />
      </div>
      <div className="cl-field full">
        <label htmlFor="mensagem">Mensagem</label>
        <textarea
          id="mensagem"
          name="mensagem"
          required
          placeholder="Diga qual artigo ou tema, o que você percebeu e, se for uma correção, onde está o trecho."
        />
      </div>
      <div className="send">
        <span className="cl-meta" aria-live="polite">
          {opened
            ? "Abrimos seu aplicativo de e-mail com a mensagem pronta."
            : "Sem lista de e-mails. Só a resposta sobre o conteúdo."}
        </span>
        <button className="cl-btn cl-btn--primary" type="submit">
          Enviar feedback
        </button>
      </div>
    </form>
  );
}
