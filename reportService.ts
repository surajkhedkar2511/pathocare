import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { TestReport, Invoice } from '../types';

export const reportService = {
  async downloadReportPDF(elementId: string, fileName: string): Promise<void> {
    let element = document.getElementById(elementId);
    if (!element) {
      element = document.getElementById('morya-pathology-report-full') ||
                document.getElementById('morya-pathology-report') ||
                (document.querySelector('.report-container') as HTMLElement);
    }

    if (!element) {
      console.error(`Element with id ${elementId} not found`);
      window.print();
      return;
    }

    try {
      // 1. Ensure all web fonts are fully loaded before capturing
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      // 2. High-resolution canvas capture with pristine unscaled coordinates
      const canvas = await html2canvas(element, {
        scale: 2, // High resolution (crisp text & vector-like graphics)
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          const el = clonedDoc.getElementById(elementId) ||
                     clonedDoc.getElementById('morya-pathology-report-full') ||
                     clonedDoc.getElementById('morya-pathology-report') ||
                     (clonedDoc.querySelector('.report-container') as HTMLElement);

          if (el) {
            // CRITICAL: Strip any ancestor CSS transform: scale(...) so html2canvas measures true 1:1 coordinates
            let parent = el.parentElement;
            while (parent && parent !== clonedDoc.body) {
              parent.style.transform = 'none';
              parent.style.webkitTransform = 'none';
              parent.style.zoom = '1';
              parent.style.filter = 'none';
              parent.style.backdropFilter = 'none';
              parent = parent.parentElement;
            }

            // Reset target element transforms and ensure zero letter/word spacing glitches
            el.style.transform = 'none';
            el.style.webkitTransform = 'none';
            el.style.zoom = '1';
            el.style.letterSpacing = 'normal';
            el.style.wordSpacing = 'normal';
            el.style.boxShadow = 'none';
            el.style.border = 'none';
            el.style.margin = '0 auto';
            el.style.backgroundColor = '#ffffff';

            // Clean letterSpacing and wordSpacing on all child nodes
            const allNodes = el.querySelectorAll('*');
            allNodes.forEach((node) => {
              const htmlNode = node as HTMLElement;
              if (htmlNode.style) {
                htmlNode.style.letterSpacing = 'normal';
                htmlNode.style.wordSpacing = 'normal';
              }
            });
          }
        }
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth(); // 210mm
      const pageHeight = pdf.internal.pageSize.getHeight(); // 297mm
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      // Clean single-page vs multi-page handling
      if (imgHeight <= pageHeight * 1.05) {
        // Fits comfortably on 1 A4 page
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, Math.min(imgHeight, pageHeight), undefined, 'FAST');
      } else {
        // Multi-page slicing so no content gets clipped or overlapped
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
          position -= pageHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
          heightLeft -= pageHeight;
        }
      }

      pdf.save(`${fileName}.pdf`);
    } catch (e) {
      console.error('Error generating PDF', e);
      window.print();
    }
  },

  async openReportPDFInNewTab(elementId: string): Promise<void> {
    let element = document.getElementById(elementId);
    if (!element) {
      element = document.getElementById('morya-pathology-report-full') ||
                document.getElementById('morya-pathology-report') ||
                (document.querySelector('.report-container') as HTMLElement);
    }

    if (!element) {
      window.print();
      return;
    }

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          const el = clonedDoc.getElementById(elementId) ||
                     clonedDoc.getElementById('morya-pathology-report-full') ||
                     clonedDoc.getElementById('morya-pathology-report') ||
                     (clonedDoc.querySelector('.report-container') as HTMLElement);

          if (el) {
            let parent = el.parentElement;
            while (parent && parent !== clonedDoc.body) {
              parent.style.transform = 'none';
              parent.style.webkitTransform = 'none';
              parent.style.zoom = '1';
              parent = parent.parentElement;
            }
            el.style.transform = 'none';
            el.style.letterSpacing = 'normal';
            el.style.wordSpacing = 'normal';
            el.style.boxShadow = 'none';
          }
        }
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      if (imgHeight <= pageHeight * 1.05) {
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, Math.min(imgHeight, pageHeight), undefined, 'FAST');
      } else {
        let heightLeft = imgHeight;
        let position = 0;
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;
        while (heightLeft > 0) {
          position -= pageHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
          heightLeft -= pageHeight;
        }
      }

      const pdfBlobUrl = pdf.output('bloburl');
      const win = window.open(pdfBlobUrl, '_blank');
      if (win) {
        win.focus();
      }
    } catch (e) {
      console.error('Error opening PDF', e);
      window.print();
    }
  },

  async generatePdfDataUrl(elementId: string): Promise<string | null> {
    let element = document.getElementById(elementId);
    if (!element) {
      element = document.getElementById('morya-pathology-report-full') ||
                document.getElementById('morya-pathology-report') ||
                (document.querySelector('.report-container') as HTMLElement);
    }
    if (!element) return null;

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      return pdf.output('datauristring');
    } catch (e) {
      console.error('Error generating PDF data url', e);
      return null;
    }
  },

  async triggerPrint(elementId: string = 'morya-pathology-report'): Promise<void> {
    // Native vector print using @media print in the browser
    window.print();
  },

  getWhatsAppShareUrl(report: TestReport, patientPhone: string): string {
    const cleanPhone = patientPhone.replace(/[^0-9]/g, '');
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    const message = encodeURIComponent(
      `Dear ${report.patientName},\n\nYour pathology lab report (${report.reportNo}) from Morya Pathology Lab is ready.\n\n` +
      `Patient ID: ${report.patientId}\n` +
      `Report Date: ${report.reportDate}\n` +
      `Tests: ${report.results.map(r => r.testName).join(', ')}\n\n` +
      `You can view and download your verified digital report here:\n` +
      `https://moryalab.com/reports/${report.id}\n\n` +
      `Thank you,\nMorya Pathology Lab\nContact: 9325494497`
    );

    return `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${message}`;
  },

  getWhatsAppInvoiceUrl(invoice: Invoice, patientPhone: string): string {
    const cleanPhone = patientPhone.replace(/[^0-9]/g, '');
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    const message = encodeURIComponent(
      `Dear ${invoice.patientName},\n\nThank you for choosing Morya Pathology Lab.\n\n` +
      `Invoice No: ${invoice.invoiceNo}\n` +
      `Amount Paid: ₹${invoice.paidAmount}\n` +
      `Balance Due: ₹${invoice.dueAmount}\n\n` +
      `For any query, please call: 9325494497`
    );

    return `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${message}`;
  }
};
