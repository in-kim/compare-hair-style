'use client';

import React, { useState } from 'react';
import { UploadZone } from '@/components/UploadZone';
import { swapFaceAndHair } from '@/lib/api';
import { Upload, ArrowRight, Loader2, CheckCircle2, Download, Sparkles, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ProcessPage() {
  const [step, setStep] = useState<'face' | 'hair' | 'processing' | 'result'>('face');
  const [faceFile, setFaceFile] = useState<File | null>(null);
  const [hairFile, setHairFile] = useState<File | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  const handleNext = async () => {
    if (step === 'face' && faceFile) {
      setStep('hair');
    } else if (step === 'hair' && hairFile && faceFile) {
      setStep('processing');
      try {
        const result = await swapFaceAndHair(faceFile, hairFile);
        setResultUrl(result);
        setStep('result');
      } catch (error) {
        console.error('Failed to process:', error);
        // Handle error state here
        setStep('face'); // Reset for now
      }
    }
  };

  const handleReset = () => {
    setStep('face');
    setFaceFile(null);
    setHairFile(null);
    setResultUrl(null);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl glass-card rounded-3xl shadow-2xl overflow-hidden">

        {/* Progress Bar */}
        <div className="h-1 bg-artlist-gray w-full">
          <div
            className="h-full bg-gradient-to-r from-artlist-accent-start to-artlist-accent-end transition-all duration-500 ease-out"
            style={{
              width: step === 'face' ? '25%' :
                step === 'hair' ? '50%' :
                  step === 'processing' ? '75%' : '100%'
            }}
          />
        </div>

        <div className="p-8 md:p-12">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {step === 'face' && 'First, upload your face'}
              {step === 'hair' && 'Now, choose the hairstyle'}
              {step === 'processing' && 'Magic in progress...'}
              {step === 'result' && 'Here is your new look!'}
            </h1>
            <p className="text-artlist-text-body text-lg">
              {step === 'face' && 'Choose a clear photo of your face for the best results.'}
              {step === 'hair' && 'Upload a photo with the hairstyle you want to try.'}
              {step === 'processing' && 'Our AI is blending your face with the new hairstyle.'}
              {step === 'result' && 'Like it? Download or try another style.'}
            </p>
          </div>

          {/* Content Area */}
          <div className="min-h-[400px] flex flex-col items-center justify-center">

            {step === 'face' && (
              <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
                <UploadZone
                  label="Upload Face Photo"
                  onFileSelect={setFaceFile}
                  selectedFile={faceFile}
                />
              </div>
            )}

            {step === 'hair' && (
              <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
                <UploadZone
                  label="Upload Hairstyle Photo"
                  onFileSelect={setHairFile}
                  selectedFile={hairFile}
                />
              </div>
            )}

            {step === 'processing' && (
              <div className="flex flex-col items-center space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-artlist-accent-start to-artlist-accent-end rounded-full blur-xl opacity-50 animate-pulse" />
                  <div className="relative bg-artlist-card p-8 rounded-full shadow-xl border border-white/10">
                    <Loader2 className="w-16 h-16 text-artlist-accent-start animate-spin" />
                  </div>
                </div>
                <p className="text-lg font-medium text-artlist-text-body animate-pulse">
                  Analyzing facial features...
                </p>
              </div>
            )}

            {step === 'result' && resultUrl && (
              <div className="w-full max-w-2xl animate-in fade-in zoom-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-artlist-text-body text-center">Original Face</p>
                    <img
                      src={faceFile ? URL.createObjectURL(faceFile) : ''}
                      className="w-full h-64 object-cover rounded-xl shadow-md opacity-70 border border-white/10"
                      alt="Original"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-artlist-text-body text-center">Target Hair</p>
                    <img
                      src={hairFile ? URL.createObjectURL(hairFile) : ''}
                      className="w-full h-64 object-cover rounded-xl shadow-md opacity-70 border border-white/10"
                      alt="Hair"
                    />
                  </div>
                </div>

                <div className="relative group rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  <img
                    src={resultUrl}
                    className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                    alt="Result"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 flex justify-center space-x-4">
                    <a
                      href={resultUrl}
                      download="new-look.png"
                      className="flex items-center space-x-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors shadow-lg"
                    >
                      <Download size={20} />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Actions */}
          <div className="mt-12 flex justify-center">
            {step === 'face' && (
              <button
                onClick={handleNext}
                disabled={!faceFile}
                className="group flex items-center space-x-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-white/10"
              >
                <span>Next Step</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            {step === 'hair' && (
              <button
                onClick={handleNext}
                disabled={!hairFile}
                className="group flex items-center space-x-2 bg-gradient-to-r from-artlist-accent-start to-artlist-accent-end text-white px-8 py-4 rounded-full font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-purple-500/25"
              >
                <Sparkles className="w-5 h-5" />
                <span>Generate Look</span>
              </button>
            )}

            {step === 'result' && (
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md items-center justify-center">
                <button
                  onClick={() => {
                    if (resultUrl) {
                      const link = document.createElement('a');
                      link.href = resultUrl;
                      link.download = 'nano-banana-style.png';
                      link.click();
                    }
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-artlist-accent-start to-artlist-accent-end text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-lg shadow-purple-500/25"
                >
                  <Download size={20} />
                  <span>Download</span>
                </button>

                <button
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold transition-all"
                >
                  <RefreshCw size={20} />
                  <span>Try Another Style</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
