"use client";

import Context from "@/context/Context";
import Store from "@/redux/store";
import { Provider } from "react-redux";

import MobileMenu from "@/components/Header/MobileMenu";
import BreadCrumb from "@/components/Common/BreadCrumb";
import KITHeader from "@/components/Header/KITHeader";
import KITFooter from "@/components/Footer/KITFooter";

import NorthAmericaChapter from "@/components/(Alumni)/component/NorthAmericaChapter";

const NorthAmericaChapterPage = () => {
  return (
    <Provider store={Store}>
      <Context>
        <MobileMenu />
        <KITHeader headerSticky="rbt-sticky" headerType="" />
        <BreadCrumb
          title="North America Chapter"
          text="North America Chapter"
        />
        <NorthAmericaChapter />
        <KITFooter />
      </Context>
    </Provider>
  );
};

export default NorthAmericaChapterPage;
