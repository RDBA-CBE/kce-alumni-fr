import BackToTop from '@/app/backToTop';
import EuropeanChapter from './(european-chapter)';

export const metadata = {
  title: 'Karpagam College Of Engineering - European Chapter',
  description: 'Meet the office bearers of the Karpagam College of Engineering European Chapter.',
};

const EuropeanChapterPage = async () => {
  return (
    <>
      <EuropeanChapter />
      <BackToTop />
    </>
  );
};

export default EuropeanChapterPage;
