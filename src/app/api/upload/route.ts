import { fileAPI } from '@/sdk/api';
import type { CreateFileOutputDto } from '@/sdk/files';
import type { AxiosResponse } from 'axios';

export async function POST(request: Request) {
  const token = getCookie(request, 'token');
  if (!token) {
    return new Response('Sua sessão expirou', { status: 401 });
  }

  const formData = await request.formData();
  const files = formData.getAll('uploads');

  let allFiles = {};
  // Iterar sobre os arquivos e fazer algo com os dados binários
  for (const file of files) {
    if (file instanceof File) {
      // Verificar se o item é uma instância de File

      const fileUpload = await fileAPI.fileControllerCreate(
        'e157951f-0830-4023-8d00-3c5639780a12',
        file.name,
        file,
        undefined,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      allFiles = fileUpload.data;
      // Aqui você pode processar os dados binários conforme necessário
      // Por exemplo, salvar em um banco de dados, enviar para outro serviço, etc.
    } else {
      return new Response('Item recebido não é um arquivo', { status: 500 });
    }
  }

  console.log('payload', allFiles);

  //@ts-ignore
  return new Response(JSON.stringify(allFiles), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // if (Math.random() < 0.2) {
  //     return new Response("Failed to process file", { status: 500 });
  // } else {
  //     return new Response("File Uploaded", { status: 200 });
  // }
}

export async function GET(request: Request) {
  return new Response('Hello World!', { status: 200 });
}

function getCookie(request: Request, cookieName: string): string | undefined {
  const cookieHeader = request.headers.get('cookie'); // Obtém o cabeçalho 'cookie'
  if (!cookieHeader) return undefined; // Retorna undefined se não houver cookies

  // Divide a string de cookies e transforma em um objeto
  const cookies = Object.fromEntries(
    cookieHeader.split('; ').map((cookie) => {
      const [name, ...value] = cookie.split('=');
      return [name, value.join('=')];
    }),
  );

  return cookies[cookieName]; // Retorna o valor do cookie solicitado
}
