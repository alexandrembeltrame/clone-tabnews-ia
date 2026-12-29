import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;
    return Number(response.headers.get("x-pagination-total-rows")) || null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const total = await getTotalContents();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos agora.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p>
        <TotalContents />
      </p>
      <a href="https://www.tabnews.com.br">Acessar o TabNews oficial</a>
    </main>
  );
}
