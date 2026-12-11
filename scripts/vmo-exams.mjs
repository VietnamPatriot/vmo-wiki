const titan = 'https://titanhanoi.vn/thu-vien/thu-vien-de-thi/hoc-sinh-gioi-quoc-gia/';
const official2026 = 'https://cdn.nhandan.vn/files/fdff11c3511f9f0e661c59ea7de0a9a14d45bb36fea217d69c90b9091e73317e/01toan.pdf';
const official2024 = 'https://minio.ftech.ai/fs-landing/de_thi_chon_hoc_sinh_gioi_quoc_gia_mon_toan_thpt_nam_hoc_2023_2024_1_aed4b912a5.pdf';
const official2025 = 'https://cdn.nhandan.vn/files/HlmwYLBjX1w0efOupLjkT1g9RGuLlJYSql39Hv6Citp8My4mHWW3qzNEh3uJualy/01-toan-3-7270.pdf';
const official2022 = 'https://images.tuyensinh247.com/picture/2022/0331/1-toan.pdf';

// Years use the school year's ending year, as in the published VMO archive.
// Statements are displayed from the original papers rather than transcribed.
export const exams = [
  { year: 2026, dates: ['25/12/2025', '26/12/2025'], drive: '1VEChopv87g8pe3DcBkx895CLPr1TnL9X', paper: official2026, paperPages: [1, 6],
    release: 'https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-dap-an-ky-thi-chon-hoc-sinh-gioi-quoc-gia-thpt-nam-hoc-2025-2026-242.html',
    solutions: official2026, credit: 'Bộ Giáo dục và Đào tạo · Đáp án chính thức', pages: [2, 3, 3, 4, 7, 10, 11] },
  { year: 2025, dates: ['25/12/2024', '26/12/2024'], firstDay: 3, drive: '1QnIU1c09L_sM6fqeZrKVJdxSBMul3C6e', paper: official2025, paperPages: [1, 2],
    release: 'https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-va-dap-an-ky-thi-chon-hoc-sinh-gioi-quoc-gia-thpt-nam-hoc-2024-2025-171.html',
    solutions: 'https://file.montoan.com.vn/file-pdf/de-thi-chon-hoc-sinh-gioi-quoc-gia-mon-toan-thpt-nam-hoc-2024-2025.pdf', credit: 'Đội Huấn luyện viên Trải nghiệm VMO', pages: [5, 5, 7, 10, 12, 13] },
  { year: 2024, dates: ['05/01/2024', '06/01/2024'], drive: '1onkVOxQEOyDDr6pY6014GupkcMiJ5nAu', paper: official2024, paperPages: [1, 2],
    release: 'https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/bo-giao-duc-va-dao-tao-cong-bo-ket-qua-ky-thi-chon-hoc-sinh-gioi-quoc-gia-trung-hoc-pho-thong-nam-hoc-2023-2024-79.html',
    solutions: official2024, credit: 'Bộ Giáo dục và Đào tạo · Hướng dẫn chấm', pages: [3, 4, 5, 8, 12, 13, 15] },
  { year: 2023, dates: ['24/02/2023', '25/02/2023'], drive: '1DwxBZhf5TXK-RAisgpGzwFaTBHC8ZPnZ',
    solutions: 'https://minio.ftech.ai/fs-landing/de_thi_chon_hoc_sinh_gioi_quoc_gia_mon_toan_thpt_nam_hoc_2022_2023_5efda333b4.pdf', credit: 'Võ Quốc Bá Cẩn và nhóm tác giả · Lời giải và bình luận', pages: [3, 4, 5, 6, 9, 10, 11] },
  { year: 2022, dates: ['04/03/2022', '05/03/2022'], drive: '1QosvbqhcqLYEbR28JoIeE1IZun1FhCxw', paper: official2022, paperPages: [1, 2],
    solutions: official2022, credit: 'Bộ Giáo dục và Đào tạo · Hướng dẫn chấm', pages: [3, 4, 4, 5, 5, 6, 7] },
  { year: 2021, dates: ['25/12/2020', '26/12/2020'], drive: '1G2T7CgTLNt5p1G9L37JEQqWX0jIxDisL',
    solutions: 'https://file.montoan.com.vn/file-pdf/de-thi-chon-hoc-sinh-gioi-quoc-gia-mon-toan-nam-hoc-2020-2021.pdf', credit: 'Nguyễn Tăng Vũ, Lê Phúc Lữ và Nguyễn Công Thành', pages: [5, 6, 7, 9, 11, 12, 14] },
  { year: 2020, dates: ['27/12/2019', '28/12/2019'], drive: '1bXoRCJ2vD4tyyxdzwu86t89CZwegXhQ2',
    solutions: 'https://hdgmvietnam.org/wp-content/uploads/2024/08/hdgmvietnam.orgde-thi-chon-hoc-sinh-gioi-quoc-gia-thpt-mon-toan-nam-hoc-2019-2020.pdf', credit: 'Lê Phúc Lữ tổng hợp · Lời giải và bình luận', pages: [4, 6, 8, 9, 11, 13, 14] },
  { year: 2019, dates: ['13/01/2019', '14/01/2019'], drive: '1xuwhQGyuJ7agLG-HbI1KhIlTSbZcO16P',
    solutions: 'https://drive.google.com/file/d/1PjEYrm2pt46mgd0L9WnWZu6y4JiQnBbe/view', solutionPreview: 'https://drive.google.com/file/d/1PjEYrm2pt46mgd0L9WnWZu6y4JiQnBbe/preview',
    credit: 'Lê Phúc Lữ · Lời giải và bình luận', pages: [2, 5, 8, 10, 14, 16, 18] },
  { year: 2018, dates: ['11/01/2018', '12/01/2018'], drive: '1CvmS2rQx6KgRqtTjyWjTQ9x5ve4dblEP',
    solutions: 'https://file.montoan.com.vn/file-pdf/loi-giai-va-binh-luan-de-thi-vmo-2018.pdf', credit: 'Trần Nam Dũng và nhóm tác giả · Lời giải và bình luận', pages: [4, 7, 9, 11, 13, 15, 18] },
  { year: 2017, dates: ['05/01/2017', '06/01/2017'], drive: '1y3tU73GbMlcJBGFY8CVWkzuWcQfMKH3T',
    solutions: 'https://lovetoan.wordpress.com/wp-content/uploads/2017/08/loi-giai-quoc-gia-2017.pdf', credit: 'Nhóm Epsilon · Lời giải và bình luận', pages: [6, 8, 9, 15, 19, 23, 26] }
];

export function assembleExams(proofs, renderTex) {
  return exams.map(exam => {
    const firstDay = exam.firstDay ?? 4;
    const drive = `https://drive.google.com/file/d/${exam.drive}`;
    const days = exam.dates.map((date, index) => {
      const start = index === 0 ? 1 : firstDay + 1;
      const count = index === 0 ? firstDay : 3;
      const page = exam.paperPages?.[index];
      const paper = page ? `${exam.paper}#page=${page}` : `${drive}/view#page=${index + 1}`;
      const preview = page ? paper : `${drive}/preview#page=${index + 1}`;
      return { date, paper, preview, page: page ?? index + 1, problems: Array.from({ length: count }, (_, offset) => {
        const number = start + offset;
        const solutionPage = exam.pages[number - 1];
        if (!solutionPage) throw new Error(`Missing solution page for VMO ${exam.year}, problem ${number}`);
        const proof = proofs[`${exam.year}.${number}`];
        const fragment = `#page=${solutionPage}`;
        return {
          number, credit: exam.credit, solutionPage,
          solution: exam.solutions + fragment,
          solutionPreview: (exam.solutionPreview ?? exam.solutions) + fragment,
          ...(proof ? { idea: proof.idea, proof: proof.tex ? renderTex(proof.tex) : '' } : {})
        };
      }) };
    });
    return { year: exam.year, source: exam.release ?? titan, days };
  });
}
