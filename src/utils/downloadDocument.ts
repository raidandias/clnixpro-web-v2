const downloadDocument = (documentBlob: Blob, filename?: string): void => {
  const downloadLink = document.createElement('a');
  downloadLink.href = URL.createObjectURL(documentBlob);

  // Tenta pegar o tipo MIME do Blob
  const mimeType = documentBlob.type || 'application/octet-stream';

  // Se o nome do arquivo não for passado, tenta extrair do conteúdo
  const defaultFilename = filename || 'documento.' + mimeType.split('/')[1];

  // Define o nome do arquivo e tipo MIME para download
  downloadLink.download = defaultFilename;

  // Adiciona o link e dispara o clique para download
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
};

export default downloadDocument;
