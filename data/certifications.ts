export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  note: string;
  isEditablePlaceholder: boolean;
  pdfUrl: string | null;
}

/**
 * Editable certifications list.
 * Place verified certificate PDFs under /public/certificates/ and update pdfUrl below.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-python-ds',
    title: 'IBM Python and Data Structures',
    issuer: 'IBM',
    note: 'Editable entry: Add your official certificate title details, completion date, and PDF file link when ready.',
    isEditablePlaceholder: true,
    pdfUrl: null,
  },
  {
    id: 'wadhwani-foundation',
    title: 'Wadhwani Foundation Certification',
    issuer: 'Wadhwani Foundation',
    note: 'Editable entry: Add the specific Wadhwani Foundation program title and certificate PDF link when ready.',
    isEditablePlaceholder: true,
    pdfUrl: null,
  },
];
