'use client';
import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import FileList from '@/components/FileList';
import OptionSelector from '@/components/OptionSelector';
import TextOptions from '@/components/TextOptions';
import { Download, Loader2, Sparkles, Image as ImageIcon, FileText, CheckCircle, Scissors } from 'lucide-react';

export default function ConverterApp() {
  const [files, setFiles] = useState([]);
  const [mode, setMode] = useState('single'); // Default to single

  // Text Options State
  const [fontSize, setFontSize] = useState(12);
  const [fontFamily, setFontFamily] = useState('Helvetica');

  const [isConverting, setIsConverting] = useState(false);
  const [resultUrl, setResultUrl] = useState(null);
  const [status, setStatus] = useState('');

  const handleFilesSelected = (newFiles) => {
    setFiles(prev => [...prev, ...newFiles]);
    setResultUrl(null); // Reset result on change
  };

  const handleRemoveFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleConvert = async () => {
    if (files.length === 0) return;

    setIsConverting(true);
    setStatus('Preparando arquivos...');
    setResultUrl(null);

    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('mode', mode);

    // Append Text Options
    formData.append('fontSize', fontSize);
    formData.append('fontFamily', fontFamily);

    try {
      setStatus('Processando...');
      const response = await fetch('/api/convert', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Falha na conversão');

      setStatus('Finalizando...');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setResultUrl(url);
      setStatus('Pronto!');
    } catch (error) {
      console.error(error);
      setStatus('Ocorreu um erro');
    } finally {
      setIsConverting(false);
    }
  };

  // Determine filename
  const getDownloadName = () => {
    // If split-pages, ALWAYS zip (because it creates multiple files even for 1 input)
    if (mode === 'split-pages') return "paginas_separadas.zip";
    // If separate mode with multiple files, zip
    if (mode === 'separate' && files.length > 1) return "arquivos_convertidos.zip";
    // Otherwise (single mode, or separate with 1 file), pdf
    return "documento_convertido.pdf";
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">PDF <span>Wizard</span></h1>
        <p className="app-subtitle">
          Transforme suas imagens e textos em PDFs profissionais com nosso conversor de última geração.
          Seguro, rápido e bonito.
        </p>
      </header>

      <div className="grid-layout">
        {/* Sidebar / Options */}
        <div className="flex-col gap-4 order-2 md:order-1">
          <OptionSelector mode={mode} onSelect={setMode} />

          <FileList files={files} onRemove={handleRemoveFile} />

          <TextOptions
            files={files}
            fontSize={fontSize}
            setFontSize={setFontSize}
            fontFamily={fontFamily}
            setFontFamily={setFontFamily}
          />

          {files.length > 0 && (
            <div className="glass-panel" style={{ textAlign: 'center' }}>
              <button
                onClick={handleConvert}
                disabled={isConverting}
                className={`btn ${mode === 'split-pages' ? 'btn-split' : 'btn-primary'}`}
                style={mode === 'split-pages' ? { background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 0 20px rgba(245, 158, 11, 0.2)' } : {}}
              >
                {isConverting ? (
                  <span className="flex-center gap-2">
                    <Loader2 className="spin" size={20} /> <span>{status}</span>
                  </span>
                ) : (
                  <span className="flex-center gap-2">
                    {mode === 'split-pages' ? (
                      <>
                        <Scissors size={20} /> <span>Separar PDF</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} /> <span>Gerar PDF</span>
                      </>
                    )}
                  </span>
                )}
              </button>
            </div>
          )}

          {resultUrl && !isConverting && (
            <div className="glass-panel" style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#34d399', fontWeight: 600 }}>
                <CheckCircle size={20} />
                <span>Conversão Concluída</span>
              </div>
              <a
                href={resultUrl}
                download={getDownloadName()}
                className="btn btn-success"
              >
                <Download size={20} /> Baixar Resultado
              </a>
            </div>
          )}
        </div>

        {/* Main Upload Area */}
        <div className="order-1 md:order-2">
          <FileUpload onFilesSelected={handleFilesSelected} />

          {files.length === 0 && (
            <div className="empty-state-grid">
              <div className="empty-card">
                <ImageIcon size={32} style={{ marginBottom: '0.5rem', color: 'var(--primary)' }} />
                <div><strong>Selecione Arquivos</strong></div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Suporta múltiplas imagens</div>
              </div>
              <div className="empty-card">
                <FileText size={32} style={{ marginBottom: '0.5rem', color: 'var(--secondary)' }} />
                <div><strong>Suporte a Texto</strong></div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Arquivos de texto com quebra auto</div>
              </div>
              <div className="empty-card">
                <Download size={32} style={{ marginBottom: '0.5rem', color: 'var(--accent)' }} />
                <div><strong>PDF Instantâneo</strong></div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Baixe em segundos</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
