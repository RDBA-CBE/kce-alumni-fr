import BackToTop from '@/app/backToTop';
import NorthAmericaChapter from './(north-america-chapter)';

export const metadata = {
  title: 'Karpagam College Of Engineering - North America Chapter',
  description: 'Meet the office bearers of the Karpagam College of Engineering North America Chapter.',
};

const NorthAmericaChapterPage = async () => {
  return (
    <>
      <NorthAmericaChapter />
      <BackToTop />
    </>
  );
};

export default NorthAmericaChapterPage;
