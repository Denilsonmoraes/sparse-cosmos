import { NextResponse } from 'next/server';
import PDFDocument from 'pdfkit';
import { PDFDocument as PDFLibDocument } from 'pdf-lib';
import JSZip from 'jszip';

// Helper: Convert Image/Text to a PDF Buffer using PDFKit
// Helper: Convert Image/Text to a PDF Buffer using PDFKit
async function convertFileToPdfBuffer(file, options = {}) {
    return new Promise(async (resolve, reject) => {
        try {
            const doc = new PDFDocument({ autoFirstPage: false, size: 'A4', layout: 'portrait' });
            const buffers = [];

            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => resolve(Buffer.concat(buffers)));

            const buffer = Buffer.from(await file.arrayBuffer());

            if (file.type.startsWith('image/')) {
                const img = doc.openImage(buffer);
                doc.addPage({ size: 'A4', layout: 'portrait' });

                const pageWidth = 595.28;
                const pageHeight = 841.89;
                const margin = 50;
                const maxWidth = pageWidth - (margin * 2);
                const maxHeight = pageHeight - (margin * 2);

                doc.image(buffer, margin, margin, {
                    fit: [maxWidth, maxHeight],
                    align: 'center',
                    valign: 'center'
                });
            } else if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
                const text = buffer.toString('utf-8');
                const { fontSize = 12, fontFamily = 'Helvetica' } = options;
                doc.addPage({ size: 'A4', layout: 'portrait', margin: 50 });
                doc.font(fontFamily).fontSize(parseInt(fontSize)).text(text, {
                    align: 'left',
                    columns: 1
                });
            }
            doc.end();
        } catch (error) {
            reject(error);
        }
    });
}

export async function POST(req) {
    try {
        const formData = await req.formData();
        const files = formData.getAll('files');
        const mode = formData.get('mode'); // 'single', 'separate', 'split-pages'
        const fontSize = formData.get('fontSize') || 12;
        const fontFamily = formData.get('fontFamily') || 'Helvetica';

        if (!files || files.length === 0) {
            return NextResponse.json({ error: 'Nenhum arquivo fornecido' }, { status: 400 });
        }

        // 1. Convert all non-PDF inputs to PDF Buffers first
        const processedFiles = []; // Array of { name, buffer }

        for (const file of files) {
            let buffer;
            if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
                buffer = Buffer.from(await file.arrayBuffer());
            } else {
                buffer = await convertFileToPdfBuffer(file, { fontSize, fontFamily });
            }
            processedFiles.push({ name: file.name, buffer });
        }

        // 2. Handle modes
        if (mode === 'single') {
            const mergedPdf = await PDFLibDocument.create();

            for (const { buffer } of processedFiles) {
                try {
                    const srcPdf = await PDFLibDocument.load(buffer);
                    const copiedPages = await mergedPdf.copyPages(srcPdf, srcPdf.getPageIndices());
                    copiedPages.forEach((page) => mergedPdf.addPage(page));
                } catch (e) {
                    console.error("Error merging PDF", e);
                }
            }

            const pdfBytes = await mergedPdf.save();
            return new NextResponse(pdfBytes, {
                status: 200,
                headers: {
                    'Content-Type': 'application/pdf',
                    'Content-Disposition': 'attachment; filename="documento_unido.pdf"',
                },
            });
        }

        if (mode === 'separate') {
            const zip = new JSZip();

            processedFiles.forEach(({ name, buffer }) => {
                const filename = name.replace(/\.[^/.]+$/, "") + ".pdf";
                zip.file(filename, buffer);
            });

            const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
            return new NextResponse(zipBuffer, {
                status: 200,
                headers: {
                    'Content-Type': 'application/zip',
                    'Content-Disposition': 'attachment; filename="arquivos_convertidos.zip"',
                },
            });
        }

        if (mode === 'split-pages') {
            const zip = new JSZip();

            for (const { name, buffer } of processedFiles) {
                try {
                    const srcPdf = await PDFLibDocument.load(buffer);
                    const pageCount = srcPdf.getPageCount();
                    const baseName = name.replace(/\.[^/.]+$/, "");

                    // Use standard loop
                    for (let i = 0; i < pageCount; i++) {
                        // Create a brand new document for each page to ensure clean headers
                        const newPdf = await PDFLibDocument.create();
                        // Copy 1 page
                        const [page] = await newPdf.copyPages(srcPdf, [i]);
                        newPdf.addPage(page);

                        const pdfBytes = await newPdf.save();

                        const pageNum = String(i + 1).padStart(2, '0');
                        zip.file(`${baseName}-pag${pageNum}.pdf`, pdfBytes);
                    }
                } catch (e) {
                    console.error("Error splitting PDF", e);
                    // If we can't load it, we skip or error? 
                    // Use continue to try others
                    continue;
                }
            }

            const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
            return new NextResponse(zipBuffer, {
                status: 200,
                headers: {
                    'Content-Type': 'application/zip',
                    'Content-Disposition': 'attachment; filename="paginas_separadas.zip"',
                },
            });
        }

        return NextResponse.json({ error: 'Modo inválido' }, { status: 400 });

    } catch (error) {
        console.error('Conversion Error:', error);
        return NextResponse.json({ error: 'Erro Interno do Servidor' }, { status: 500 });
    }
}
