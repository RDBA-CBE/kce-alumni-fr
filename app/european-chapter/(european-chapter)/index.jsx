"use client";

import Context from "@/context/Context";
import Store from "@/redux/store";
import { Provider } from "react-redux";

import MobileMenu from "@/components/Header/MobileMenu";
import BreadCrumb from "@/components/Common/BreadCrumb";
import KITHeader from "@/components/Header/KITHeader";
import KITFooter from "@/components/Footer/KITFooter";

import EuropeanChapters from "@/components/(Alumni)/component/EuropeanChapter";

const EuropeanChapterPage = () => {
  return (
    <>
      <Provider store={Store}>
        <Context>
          <MobileMenu />
          <KITHeader headerSticky="rbt-sticky" headerType="" />
          <BreadCrumb
            title="European Chapter"
            text="European Chapter"
          />
          <EuropeanChapters />
          <KITFooter />
        </Context>
      </Provider>
    </>
  );
};

export default EuropeanChapterPage;
