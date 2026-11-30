import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { INVOICE_LOG_INSERT_TABLE, logToolUsage } from '@/lib/toolUsageLog';
import { markGuestInvoiceCreated } from '@/lib/guestInvoiceAttribution';
import { supabase } from '@/lib/customSupabaseClient';

/**
 * Render a tall invoice canvas into one or more A4 PDF pages.
 * Previously content taller than one page was clipped or squeezed onto page 1.
 */
function addCanvasAsPagedPdf(pdf, canvas, { marginMm = 0 } = {}) {
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const usableWidth = pdfWidth - marginMm * 2;
  const usableHeight = pdfHeight - marginMm * 2;

  const imgWidth = usableWidth;
  const imgHeight = (canvas.height * usableWidth) / canvas.width;

  // Single page fits entirely — keep previous centered look.
  if (imgHeight <= usableHeight) {
    const imgX = marginMm + (usableWidth - imgWidth) / 2;
    pdf.addImage(
      canvas.toDataURL('image/jpeg', 0.82),
      'JPEG',
      imgX,
      marginMm,
      imgWidth,
      imgHeight,
      undefined,
      'MEDIUM'
    );
    return;
  }

  // Multi-page: slice the source canvas into page-sized bands.
  const pageHeightPx = Math.floor((usableHeight * canvas.width) / usableWidth);
  let sourceY = 0;
  let pageIndex = 0;

  while (sourceY < canvas.height) {
    const sliceHeightPx = Math.min(pageHeightPx, canvas.height - sourceY);
    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = sliceHeightPx;
    const ctx = sliceCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
    ctx.drawImage(
      canvas,
      0,
      sourceY,
      canvas.width,
      sliceHeightPx,
      0,
      0,
      canvas.width,
      sliceHeightPx
    );

    const sliceImgHeight = (sliceHeightPx * usableWidth) / canvas.width;
    const sliceData = sliceCanvas.toDataURL('image/jpeg', 0.82);

    if (pageIndex > 0) pdf.addPage();
    pdf.addImage(
      sliceData,
      'JPEG',
      marginMm,
      marginMm,
      usableWidth,
      sliceImgHeight,
      undefined,
      'MEDIUM'
    );

    sourceY += sliceHeightPx;
    pageIndex += 1;
  }
}

export const usePdfExport = (previewRef, toast) => {
  const exportToPdf = async (invoiceData, invoiceBreakdown, fileName = 'invoice.pdf') => {
    const input = previewRef.current;
    if (input) {
      try {
        // Capture full scrollable content (not only the first A4 viewport).
        const canvas = await html2canvas(input, {
          scale: 2,
          useCORS: true,
          logging: false,
          imageTimeout: 15000,
          backgroundColor: '#ffffff',
          width: input.scrollWidth,
          height: input.scrollHeight,
          windowWidth: input.scrollWidth,
          windowHeight: input.scrollHeight,
        });

        const pdf = new jsPDF({
          orientation: 'p',
          unit: 'mm',
          format: 'a4',
          putOnlyUsedFonts: true,
          floatPrecision: 16,
          compress: true,
        });

        addCanvasAsPagedPdf(pdf, canvas);
        pdf.save(fileName);

        await logToolUsage(INVOICE_LOG_INSERT_TABLE);

        try {
          const { data: sessionData } = await supabase.auth.getSession();
          if (!sessionData?.session) {
            markGuestInvoiceCreated();
          }
        } catch {
          markGuestInvoiceCreated();
        }

        if (toast) {
          toast({
            title: 'PDF Gecreëerd',
            description: 'Uw factuur PDF wordt gedownload.',
          });
        }
        return true;
      } catch (error) {
        console.error('Error generating PDF:', error);
        if (toast) {
          toast({
            title: 'Fout bij PDF creatie',
            description:
              'Er is een fout opgetreden bij het genereren van de PDF. Probeer het opnieuw.',
            variant: 'destructive',
          });
        }
        return false;
      }
    } else if (toast) {
      toast({
        title: 'Fout bij PDF creatie',
        description: 'Kon het voorbeeld niet vinden. Zorg dat het voorbeeld zichtbaar is.',
        variant: 'destructive',
      });
    }
    return false;
  };

  return { exportToPdf };
};
