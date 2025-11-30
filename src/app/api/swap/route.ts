import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const faceFile = formData.get('face') as File;
    const hairFile = formData.get('hair') as File;

    if (!faceFile || !hairFile) {
      return NextResponse.json(
        { error: 'Both face and hair images are required.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_API_KEY || process.env.NANO_BANANA_API_KEY;

    if (!apiKey) {
      console.error('API Key not configured');
      return NextResponse.json(
        { error: 'Server configuration error: API Key missing.' },
        { status: 500 }
      );
    }

    console.log('Starting face swap process...');
    console.log('Face file:', faceFile.name, faceFile.type, faceFile.size);
    console.log('Hair file:', hairFile.name, hairFile.type, hairFile.size);

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image" });

    const faceBuffer = await faceFile.arrayBuffer();
    const hairBuffer = await hairFile.arrayBuffer();

    const prompt = `Replace the hair of the person in the first image with the hairstyle from the second image.

Instructions:
1. Completely remove the original hair of the person in the first image. If the person is bald, use the head shape as a base.
2. Apply the hairstyle from the second image (color, style, length, texture) onto the first person's head.
3. Adjust the new hairstyle to fit the first person's head shape and angle naturally.
4. Preserve the first person's face, facial features, skin tone, and expression exactly as they are.
5. Ensure realistic blending at the hairline and forehead.
6. Match the lighting and shadows of the new hair to the first image.
7. Keep the background of the first image.

Output a photorealistic image of the first person wearing the second person's hairstyle.`;

    console.log('Calling Gemini API for image generation...');
    const result = await model.generateContent([
      {
        text: prompt
      },
      {
        inlineData: {
          data: Buffer.from(faceBuffer).toString("base64"),
          mimeType: faceFile.type,
        },
      },
      {
        inlineData: {
          data: Buffer.from(hairBuffer).toString("base64"),
          mimeType: hairFile.type,
        },
      },
    ]);

    const response = result.response;

    // Check if response has candidates
    if (!response.candidates || response.candidates.length === 0) {
      console.error('No candidates in response');
      return NextResponse.json(
        {
          error: 'Failed to generate content',
          details: 'The AI model did not return any candidates. This might be due to content policy restrictions.'
        },
        { status: 400 }
      );
    }

    // Check for generated image in response parts
    let generatedImageBase64: string | null = null;
    let textResponse: string | null = null;

    for (const part of response.candidates[0].content.parts) {
      if (part.text) {
        textResponse = part.text;
        console.log('Text response:', part.text);
      } else if (part.inlineData) {
        generatedImageBase64 = part.inlineData.data;
        console.log('Image generated successfully');
      }
    }

    if (!generatedImageBase64) {
      console.error('No image generated in response');
      return NextResponse.json(
        {
          error: 'Failed to generate image',
          details: 'The AI model did not return an image. This might be due to content policy restrictions.',
          textResponse: textResponse
        },
        { status: 400 }
      );
    }

    // Return the generated image as base64 data URL
    const imageDataUrl = `data:image/png;base64,${generatedImageBase64}`;

    return NextResponse.json({
      result: imageDataUrl,
      textResponse: textResponse,
      success: true
    });

  } catch (error: any) {
    console.error('Internal Server Error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });

    return NextResponse.json(
      {
        error: 'Internal Server Error',
        details: error.message || 'Unknown error'
      },
      { status: 500 }
    );
  }
}
