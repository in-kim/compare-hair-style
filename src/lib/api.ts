export async function swapFaceAndHair(faceFile: File, hairFile: File): Promise<string> {
  const formData = new FormData();
  formData.append('face', faceFile);
  formData.append('hair', hairFile);

  const response = await fetch('/api/swap', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to process image');
  }

  const data = await response.json();
  return data.result;
}
